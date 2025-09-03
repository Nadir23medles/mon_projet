
'use server';

import { z } from 'zod';
import { auth, db } from '@/lib/firebase';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc, collection, query, where, getDocs } from 'firebase/firestore';

// Schéma de validation pour l'inscription - Défini côté client maintenant
const registerSchema = z.object({
  username: z.string().min(3, 'Le nom d\'utilisateur doit contenir au moins 3 caractères.'),
  phone: z.string().min(10, 'Le numéro de téléphone est obligatoire et doit être valide.'),
  email: z.string().email('L\'adresse e-mail n\'est pas valide.'),
  password: z.string().min(6, 'Le mot de passe doit contenir au moins 6 caractères.'),
});

// Schéma de validation pour la connexion - Défini côté client maintenant
const loginSchema = z.object({
  phone: z.string().min(10, 'Le numéro de téléphone est obligatoire et doit être valide.'),
  password: z.string(),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;

export async function signUpWithEmail(data: RegisterInput) {
  const result = registerSchema.safeParse(data);

  if (!result.success) {
    return { success: false, error: 'Données invalides.', issues: result.error.issues };
  }

  const { email, password, username, phone } = result.data;

  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    // Sauvegarder les informations supplémentaires dans Firestore
    await setDoc(doc(db, 'users', user.uid), {
      uid: user.uid,
      username,
      email,
      phone,
      createdAt: new Date(),
    });

    return { success: true, userId: user.uid };
  } catch (error: any) {
    let errorMessage = 'Une erreur est survenue lors de l\'inscription.';
    if (error.code === 'auth/email-already-in-use') {
      errorMessage = 'Cette adresse e-mail est déjà utilisée.';
    }
    return { success: false, error: errorMessage };
  }
}

export async function signInWithPhone(data: LoginInput) {
  const result = loginSchema.safeParse(data);

  if (!result.success) {
    return { success: false, error: 'Données invalides.', issues: result.error.issues };
  }
  
  const { phone, password } = result.data;

  try {
    // 1. Find user by phone number in Firestore
    const usersRef = collection(db, 'users');
    const q = query(usersRef, where('phone', '==', phone));
    const querySnapshot = await getDocs(q);

    if (querySnapshot.empty) {
      return { success: false, error: 'Numéro de téléphone ou mot de passe incorrect.' };
    }

    // 2. Get email from the found user document
    const userDoc = querySnapshot.docs[0].data();
    const email = userDoc.email;
    
    // 3. Sign in with email and password
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    return { success: true, userId: userCredential.user.uid };
  } catch (error: any) {
    let errorMessage = 'Une erreur est survenue lors de la connexion.';
    if (error.code === 'auth/user-not-found' || error.code === 'auth/wrong-password' || error.code === 'auth/invalid-credential') {
      errorMessage = 'Numéro de téléphone ou mot de passe incorrect.';
    }
    return { success: false, error: errorMessage };
  }
}
