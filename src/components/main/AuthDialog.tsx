
'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { ReactNode } from 'react';

export function AuthDialog({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <Tabs defaultValue="login" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="login">Se connecter</TabsTrigger>
            <TabsTrigger value="register">S'inscrire</TabsTrigger>
          </TabsList>
          <TabsContent value="login">
            <DialogHeader>
              <DialogTitle>Connexion</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="phone-login">Numéro de téléphone</Label>
                <Input
                  id="phone-login"
                  type="tel"
                  placeholder="+33 1 23 45 67 89"
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="password-login">Mot de passe</Label>
                <Input id="password-login" type="password" required />
              </div>
            </div>
            <Button type="submit" className="w-full">
              Se connecter
            </Button>
          </TabsContent>
          <TabsContent value="register">
            <DialogHeader>
              <DialogTitle>Inscription</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
               <div className="grid gap-2">
                <Label htmlFor="username">Nom d'utilisateur</Label>
                <Input id="username" placeholder="Jeanne Dupont" required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="phone-register">Numéro de téléphone</Label>
                <Input
                  id="phone-register"
                  type="tel"
                  placeholder="+33 1 23 45 67 89"
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email">Adresse e-mail</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="password-register">Mot de passe</Label>
                <Input id="password-register" type="password" required />
              </div>
            </div>
             <Button type="submit" className="w-full">
              Créer un compte
            </Button>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
