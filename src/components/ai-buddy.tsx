'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Bot, Paperclip, Send, User, X } from "lucide-react";
import { askAiBuddy, AiBuddyState } from '@/app/actions';
import { useEffect, useRef, useState } from 'react';
import { ScrollArea } from './ui/scroll-area';
import { Avatar, AvatarFallback } from './ui/avatar';
import { cn } from '@/lib/utils';
import { Label } from './ui/label';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" size="icon" disabled={pending}>
      {pending ? <Bot className="animate-spin" /> : <Send />}
      <span className="sr-only">Send message</span>
    </Button>
  );
}

export function AiBuddy() {
  const initialState: AiBuddyState = {
    messages: [
        { role: 'assistant', content: "Hi there! I'm your AI Buddy. Ask me for workout tips, or upload a video of your performance for analysis!" }
    ],
  };
  const [state, dispatch] = useActionState(askAiBuddy, initialState);
  const formRef = useRef<HTMLFormElement>(null);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [videoPreview, setVideoPreview] = useState<string | null>(null);

  useEffect(() => {
    if(formRef.current) {
        formRef.current.reset();
        setVideoFile(null);
        setVideoPreview(null);
    }
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({
        top: scrollAreaRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [state.messages.length]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setVideoFile(file);
      const reader = new FileReader();
      reader.onload = (e) => setVideoPreview(e.target?.result as string);
      reader.readAsDataURL(file);
    }
  };

  const clearVideo = () => {
    setVideoFile(null);
    setVideoPreview(null);
    if(fileInputRef.current) {
        fileInputRef.current.value = "";
    }
  }

  return (
    <section className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <Card className="max-w-3xl mx-auto">
            <CardHeader>
                <div className="flex items-center gap-4">
                    <Bot className="h-10 w-10 text-primary" />
                    <div>
                        <CardTitle className="text-3xl font-bold font-headline">AI Buddy</CardTitle>
                        <CardDescription>Your personal AI-powered coach for guidance and motivation.</CardDescription>
                    </div>
                </div>
            </CardHeader>
            <CardContent>
                <ScrollArea className="h-[400px] w-full pr-4" ref={scrollAreaRef}>
                     <div className="space-y-4">
                        {state.messages.map((message, index) => (
                        <div
                            key={index}
                            className={cn(
                            "flex items-start gap-4",
                            message.role === "user" ? "justify-end" : ""
                            )}
                        >
                            {message.role === 'assistant' && (
                                <Avatar className='border'>
                                    <AvatarFallback><Bot /></AvatarFallback>
                                </Avatar>
                            )}
                            <div
                            className={cn(
                                "rounded-lg p-3 max-w-[80%]",
                                message.role === "user"
                                ? "bg-primary text-primary-foreground"
                                : "bg-muted"
                            )}
                            >
                            <p className="text-sm">{message.content}</p>
                            </div>
                             {message.role === 'user' && (
                                <Avatar className='border'>
                                    <AvatarFallback><User /></AvatarFallback>
                                </Avatar>
                            )}
                        </div>
                        ))}
                     </div>
                </ScrollArea>
            </CardContent>
            <form action={dispatch} ref={formRef}>
              <CardContent>
                  {videoPreview && (
                    <div className='relative mb-2'>
                        <video src={videoPreview} controls className='w-full rounded-md max-h-60' />
                        <Button variant="ghost" size="icon" className='absolute top-2 right-2 bg-black/50 hover:bg-black/75 text-white h-6 w-6' onClick={clearVideo}>
                            <X className='h-4 w-4' />
                        </Button>
                    </div>
                  )}
                  <div className='flex items-center gap-2'>
                    <Input name="message" placeholder="Ask your AI buddy..." autoComplete='off' required/>
                    <Input type="file" name="video" accept="video/*" className="hidden" ref={fileInputRef} onChange={handleFileChange}/>
                    <Button type="button" variant="outline" size="icon" onClick={() => fileInputRef.current?.click()}>
                        <Paperclip />
                        <span className="sr-only">Attach video</span>
                    </Button>
                    <SubmitButton />
                  </div>
              </CardContent>
            </form>
            {state.error && <p className="text-sm font-medium text-destructive px-6 pb-4">{state.error}</p>}
        </Card>
      </div>
    </section>
  );
}
