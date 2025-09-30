'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { AlertCircle, Bot } from "lucide-react";
import { explainError } from '@/app/actions';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="bg-accent text-accent-foreground hover:bg-accent/90">
      {pending ? 'Generating...' : 'Explain Error'}
    </Button>
  );
}

export function ErrorExplanation() {
  const initialState = { explanation: '', error: '', query: '' };
  const [state, dispatch] = useActionState(explainError, initialState);

  return (
    <section className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
      <div className="container px-4 md:px-6">
        <Card className="max-w-3xl mx-auto">
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><AlertCircle className="text-primary"/> AI-Powered Error Explanation</CardTitle>
                <CardDescription>
                Get quick, AI-generated summaries for error flags like "IMU mismatch" or "replay detected".
                </CardDescription>
            </CardHeader>
            <form action={dispatch}>
              <CardContent>
                  <Input name="query" placeholder="e.g., IMU mismatch" />
                  {state.error && <p className="text-sm font-medium text-destructive mt-2">{state.error}</p>}
              </CardContent>
              <CardFooter>
                  <SubmitButton />
              </CardFooter>
            </form>
            {state.explanation && (
              <CardContent>
                <Alert>
                  <Bot className="h-4 w-4" />
                  <AlertTitle>Explanation for &quot;{state.query}&quot;</AlertTitle>
                  <AlertDescription>
                    {state.explanation}
                  </AlertDescription>
                </Alert>
              </CardContent>
            )}
        </Card>
      </div>
    </section>
  );
}
