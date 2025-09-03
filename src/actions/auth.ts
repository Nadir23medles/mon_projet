
'use server';

import { z } from 'zod';
import { auth, db } from '@/lib/firebase';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc, collection, query, where, getDocs } from 'firebase/firestore';

// Schéma de validation pour l'inscription - Le champ email est maintenant optionnel
const registerSchema = z.object({
  username: z.string().min(3, 'Le nom d\'utilisateur doit contenir au moins 3 caractères.'),
  phone: z.string().min(10, 'Le numéro de téléphone est obligatoire et doit être valide.'),
  email: z.string().email('L\'adresse e-mail n\'est pas valide.').optional().or(z.literal('')),
  password: z.string().min(6, 'Le mot de passe doit contenir au moins 6 caractères.'),
});

// Schéma de validation pour la connexion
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

  const { username, phone, password } = result.data;
  const providedEmail = result.data.email;
  const emailToUse = providedEmail || `${phone.replace(/\s+/g, '')}@dermochic.com`;

  try {
    const usersRef = collection(db, 'users');

    // Vérifier si le numéro de téléphone est déjà utilisé
    const phoneQuery = query(usersRef, where('phone', '==', phone));
    const phoneQuerySnapshot = await getDocs(phoneQuery);
    if (!phoneQuerySnapshot.empty) {
      return { success: false, error: 'Ce numéro de téléphone est déjà utilisé.' };
    }

    // Si un email est fourni, vérifier s'il est déjà utilisé
    if (providedEmail) {
        const emailQuery = query(usersRef, where('email', '==', providedEmail));
        const emailQuerySnapshot = await getDocs(emailQuery);
        if (!emailQuerySnapshot.empty) {
            return { success: false, error: 'Cette adresse e-mail est déjà utilisée.' };
        }
    }
    
    const userCredential = await createUserWithEmailAndPassword(auth, emailToUse, password);
    const user = userCredential.user;

    // Sauvegarder les informations supplémentaires dans Firestore
    await setDoc(doc(db, 'users', user.uid), {
      uid: user.uid,
      username,
      email: emailToUse,
      phone,
      createdAt: new Date(),
    });
    
    console.log(`User ${user.uid} successfully saved to Firestore.`);

    return { success: true, userId: user.uid };
  } catch (error: any) {
    console.error("Firebase SignUp Error:", error.code, error.message);
    let errorMessage = 'Une erreur est survenue lors de l\'inscription.';
    if (error.code === 'auth/email-already-in-use') {
       // Cette erreur se déclenche si l'e-mail généré existe déjà (donc le téléphone existe) ou si l'e-mail fourni existe.
       // Nos vérifications manuelles ci-dessus devraient déjà attraper cela, mais c'est une sécurité supplémentaire.
      errorMessage = 'Cette adresse e-mail ou ce numéro de téléphone est déjà utilisé.';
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
      return { success: false, error: 'Utilisateur non inscrit. Veuillez créer un compte.' };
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
