import React from 'react'
import { z } from 'zod'
import { signInSchema } from '@/lib/schema'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Form, FormField, FormControl, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

type signInFormdata = z.infer<typeof signInSchema>
// this stores the zod validation data automatically, so that we dont have to assign it manually
//So instead of writting type User = { email: string; ... }, It says just copy everything from 
// signInSchemaa and assign it to type signInFormdata



//useForm is like a personal assistant for this specific form. It tracks everything: what the 
// user typed, if they clicked inside an input, and if there are any errors.
//<signInFormdata>: This tells the assistant exactly what kind of data to expect 
// (an email string and a password string).
const SignIn = () => {
  const form = useForm<signInFormdata>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  })
//resolver: zodResolver(signInSchema): This is the Security Guard. Every time the user types or 
// tries to submit, the form sends the data to Zod. Zod checks it against your signInSchema 
// rules. If it fails (e.g., the email is missing an @), the form stops the submission and 
// creates an error message.
//defaultValues: This is the Clean Slate. It ensures that when the page first loads, the input 
// boxes are empty strings ('') rather than undefined. This prevents annoying React warnings.

  const handleOnSubmit = (data: signInFormdata) => {
    console.log(data)
  }

  return (
    <div className='min-h-screen flex flex-col items-center justify-center bg-muted/40 p-4'>
      <Card className='w-full max-w-md shadow-xl'>
        <CardHeader className='text-center'>
          <CardTitle className='text-2xl font-bold'>Welcome Back</CardTitle>
          <CardDescription className='text-muted-foreground'>Sign in to your account to continue</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(handleOnSubmit)} className='space-y-6'>
              <FormField
                control={form.control}
                name='email'
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email Address</FormLabel>
                    <FormControl>
                      <Input type='email' placeholder='example@email.com' {...field} />
                    </FormControl>
                    <FormMessage /> {/* Error msg is displayed here*/}
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name='password'
                render={({ field }) => (
                  <FormItem>
                    <div>
                      <div className='flex items-center justify-between'>
                        <FormLabel>Password</FormLabel>
                        <div className='text-sm text-blue-600'>
                          <a href="/forgot-password">Forgot Password?</a>
                        </div>
                      </div>
                    </div>
                    <FormControl>
                      <Input type='password' placeholder='********' {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type='submit' className='w-full cursor-pointer'>Sign In</Button>
            </form>
          </Form>
        </CardContent>
        <CardFooter className='flex items-center justify-center mt-3'>
          <div className="flex items-center justify-center">
            <p className='text-sm text-muted-foreground'>
              Don&apos;t have an account?{' '}<a href="/sign-up">Sign Up</a></p>
          </div>
        </CardFooter>
      </Card>
    </div>
  )
}

export default SignIn



// This file is a great example of modern, high-quality React form handling. 
// It combines three powerful tools: React Hook Form (manages state), 
// Zod (handles validation rules), and shadcn/ui (handles the look).

// Here is the breakdown of what is happening under the hood:

// 1. The Schema (The "Rulebook")
// In your schema.ts, you defined what a "valid" sign-in looks like.
// email: Must be a string and follow email formatting. If not, show "Invalid email address".
// password: Must be at least 6 characters.

// 2. What is ...form and ...field?
// These are using the Spread Operator. They are a shortcut for passing a large object of 
// properties (props) to a component all at once.
// <Form {...form}>: The useForm hook returns an object (form) containing methods like watch, 
// register, and control. By spreading it into the shadcn <Form> component, you are providing the 
// entire "form context" to all the child components (like FormField).
// <Input {...field} />: The field object contains 4 essential props: onChange, onBlur, value, and name.
// Without ...field, you would have to write: <Input onChange={field.onChange} value={field.value} ... />
// With ...field, React Hook Form automatically connects the input's typing events to your state.

// 3. How are errors rendered?
// This is the "magic" of the shadcn/ui and React Hook Form integration:
// Validation Trigger: When you click "Sign In", form.handleSubmit runs.
// Zod Check: It asks Zod, "Does the data match the schema?"
// Error Storage: If Zod says "No," React Hook Form stores the error messages (e.g., "Invalid 
// password") in its internal state.
// The Message: The <FormMessage /> component automatically looks into that internal state. If it 
// finds an error for the name="password" field, it renders that text.