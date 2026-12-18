import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useNavigate } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import toast from 'react-hot-toast';
import { auth } from '../lib/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Spinner } from '@/components/ui/spinner';

const registerSchema = z.object({
  registrationNo: z.string().min(1, 'Registration number is required'),
  phoneNumber: z.string().min(1, 'Phone number is required'),
  email: z.string().email('Invalid email address'),
  semester: z.string().min(1, 'Semester is required'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type RegisterFormData = z.infer<typeof registerSchema>;

const RegisterPage = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });

  const registerMutation = useMutation({
    mutationFn: (data: RegisterFormData) => auth.register(data),
    onSuccess: () => {
      toast.success('Registration successful! Please login.');
      navigate('/login');
    },
  });

  const onSubmit = (data: RegisterFormData) => {
    registerMutation.mutate(data);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background py-8">
      <Card className="w-full max-w-md">
        <CardHeader className="gap-2 text-center">
          <CardTitle>
            <h1 className="text-2xl font-semibold tracking-tight">Student Registration</h1>
          </CardTitle>
          <CardDescription>Create a new account</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
            <FieldGroup className="gap-4">
              <Field data-invalid={!!errors.registrationNo}>
                <FieldLabel htmlFor="registrationNo">Registration Number</FieldLabel>
                <Input
                  id="registrationNo"
                  placeholder="e.g., 2021-CS-001"
                  aria-invalid={!!errors.registrationNo}
                  {...register('registrationNo')}
                />
                <FieldError>{errors.registrationNo?.message}</FieldError>
              </Field>

              <Field data-invalid={!!errors.phoneNumber}>
                <FieldLabel htmlFor="phoneNumber">Phone Number</FieldLabel>
                <Input
                  id="phoneNumber"
                  placeholder="e.g., +923001234567"
                  aria-invalid={!!errors.phoneNumber}
                  {...register('phoneNumber')}
                />
                <FieldError>{errors.phoneNumber?.message}</FieldError>
              </Field>

              <Field data-invalid={!!errors.email}>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input
                  id="email"
                  type="email"
                  placeholder="your.email@paf-iast.edu.pk"
                  aria-invalid={!!errors.email}
                  {...register('email')}
                />
                <FieldError>{errors.email?.message}</FieldError>
              </Field>

              <Field data-invalid={!!errors.semester}>
                <FieldLabel htmlFor="semester">Semester</FieldLabel>
                <Input
                  id="semester"
                  placeholder="e.g., 6th"
                  aria-invalid={!!errors.semester}
                  {...register('semester')}
                />
                <FieldError>{errors.semester?.message}</FieldError>
              </Field>

              <Field data-invalid={!!errors.password}>
                <FieldLabel htmlFor="password">Password</FieldLabel>
                <Input
                  id="password"
                  type="password"
                  placeholder="Minimum 6 characters"
                  aria-invalid={!!errors.password}
                  {...register('password')}
                />
                <FieldError>{errors.password?.message}</FieldError>
              </Field>
            </FieldGroup>

            <Button type="submit" className="w-full" disabled={registerMutation.isPending}>
              {registerMutation.isPending && <Spinner data-icon="inline-start" />}
              Register
            </Button>

            {registerMutation.error && (
              <p className="text-center text-sm text-destructive">
                {registerMutation.error instanceof Error
                  ? registerMutation.error.message
                  : 'Registration failed. Please try again.'}
              </p>
            )}
          </form>

          <div className="mt-4 text-center">
            <p className="text-sm text-muted-foreground">
              Already have an account?{' '}
              <button
                type="button"
                className="font-medium text-primary underline-offset-4 hover:underline"
                onClick={() => navigate('/login')}
              >
                Login here
              </button>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default RegisterPage;
