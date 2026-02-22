"use client"

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { RippleButton } from '@/components/RippleButton';
import { toast } from '@/hooks/use-toast';
import { Send, Image as ImageIcon, MessageCircle } from 'lucide-react';

export default function HelpPage() {
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setSubmitting(false);
      toast({ 
        title: "Message Sent!", 
        description: "A teacher will look at your request soon. Keep up the great work!",
        className: "bg-primary text-primary-foreground border-none"
      });
      (e.target as HTMLFormElement).reset();
    }, 1500);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-12 animate-in fade-in duration-700">
      <div className="flex flex-col md:flex-row items-center gap-10">
        <div className="flex-1 space-y-6">
          <h1 className="text-4xl font-black font-headline">Need a Hand?</h1>
          <p className="text-lg text-muted-foreground leading-relaxed">
            Stuck on a tricky preposition? Our mascot's helpers are here for you! Tell us what's difficult and we'll help you out.
          </p>
          
          <div className="grid grid-cols-1 gap-4">
            <div className="flex items-center gap-4 p-4 rounded-2xl bg-white border shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <MessageCircle className="text-primary" />
              </div>
              <div>
                <p className="font-bold">Ask Anything</p>
                <p className="text-sm text-muted-foreground">Grammar, quizzes, or games!</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 rounded-2xl bg-white border shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center">
                <ImageIcon className="text-secondary" />
              </div>
              <div>
                <p className="font-bold">Attach Screen</p>
                <p className="text-sm text-muted-foreground">Show us exactly what you see.</p>
              </div>
            </div>
          </div>
        </div>

        <Card className="flex-1 rounded-[2.5rem] border-none shadow-2xl bg-white overflow-hidden">
          <CardHeader className="bg-primary/5 p-8 border-b border-primary/10">
            <CardTitle className="font-headline text-2xl">Send Help Request</CardTitle>
            <CardDescription>We'll get back to you in a flash!</CardDescription>
          </CardHeader>
          <form onSubmit={handleSubmit}>
            <CardContent className="p-8 space-y-6">
              <div className="space-y-2">
                <Label htmlFor="subject" className="text-sm font-bold uppercase tracking-wider ml-1">Subject</Label>
                <Input id="subject" placeholder="What's bothering you?" required className="rounded-xl border-2 focus-visible:ring-primary h-12" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message" className="text-sm font-bold uppercase tracking-wider ml-1">Your Message</Label>
                <Textarea id="message" placeholder="Describe the problem here..." required className="rounded-xl border-2 focus-visible:ring-primary min-h-[150px] p-4" />
              </div>
            </CardContent>
            <CardFooter className="p-8 pt-0">
              <RippleButton type="submit" disabled={submitting} className="w-full h-14 text-lg font-headline rounded-2xl">
                {submitting ? "Sending..." : "Submit Help Request"}
                <Send className="ml-2 w-5 h-5" />
              </RippleButton>
            </CardFooter>
          </form>
        </Card>
      </div>
    </div>
  );
}