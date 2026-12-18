import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useNavigate } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';
import { Library, ShieldCheck, ArrowRight, AlertCircle } from 'lucide-react';
import { auth } from '../lib/api';
import { useAuth } from '../contexts/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Field, FieldError, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Spinner } from '@/components/ui/spinner';

const loginSchema = z.object({
  registrationNo: z.string().min(1, 'Registration number is required'),
  password: z.string().min(1, 'Password is required'),
});

type LoginFormData = z.infer<typeof loginSchema>;

const LoginPage = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  const loginMutation = useMutation({
    mutationFn: (data: LoginFormData) => {
      return auth.loginAdmin(data.registrationNo, data.password);
    },
    onSuccess: (response) => {
      if (response.success) {
        login(response.data.token, response.data.user);
        navigate('/admin');
      }
    },
  });

  const onSubmit = (data: LoginFormData) => {
    loginMutation.mutate(data);
  };

  return (
    <div className="grid min-h-screen grid-cols-1 bg-background lg:grid-cols-2">
      {/* Brand panel — left half on desktop, decorative */}
      <aside
        className="relative hidden lg:flex flex-col justify-between bg-primary p-12 text-primary-foreground"
        aria-hidden="true"
      >
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-md bg-primary-foreground/10">
            <Library className="size-5" />
          </div>
          <span className="text-lg font-semibold tracking-tight">PAF-IAST Library</span>
        </div>

        <div className="flex max-w-md flex-col gap-6">
          <h2 className="text-3xl font-semibold leading-tight tracking-tight">
            Study rooms, scheduled with care.
          </h2>
          <p className="text-base leading-relaxed text-primary-foreground/70">
            Reserve a study room in seconds. Admins approve bookings, manage queues,
            and keep the library running smoothly.
          </p>
          <div className="flex items-center gap-2 text-sm text-primary-foreground/70">
            <ShieldCheck className="size-4" />
            <span>Secure administrator access</span>
          </div>
        </div>

        <p className="text-xs text-primary-foreground/50">
          © {new Date().getFullYear()} PAF-IAST. All rights reserved.
        </p>
      </aside>

      {/* Form panel — always visible */}
      <main
        className="flex items-center justify-center bg-background p-6 sm:p-12"
        aria-label="Login form"
      >
        <Card className="w-full max-w-md">
          <CardHeader className="gap-2">
            <div className="mb-2 flex items-center gap-2 lg:hidden">
              <div className="flex size-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
                <Library className="size-4" />
              </div>
              <span className="text-sm font-semibold text-foreground">PAF-IAST Library</span>
            </div>
            <CardTitle>
              <h1 className="text-2xl font-semibold tracking-tight">Admin Sign In</h1>
            </CardTitle>
            <CardDescription>Use your administrator credentials to continue.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
              <FieldGroup className="gap-4">
                <Field data-invalid={!!errors.registrationNo}>
                  <FieldLabel htmlFor="registrationNo">Registration Number</FieldLabel>
                  <Input
                    id="registrationNo"
                    placeholder="e.g. 2021-CS-001"
                    autoComplete="username"
                    aria-required="true"
                    aria-invalid={!!errors.registrationNo}
                    {...register('registrationNo')}
                  />
                  <FieldError>{errors.registrationNo?.message}</FieldError>
                </Field>

                <Field data-invalid={!!errors.password}>
                  <FieldLabel htmlFor="password">Password</FieldLabel>
                  <Input
                    id="password"
                    type="password"
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    aria-required="true"
                    aria-invalid={!!errors.password}
                    {...register('password')}
                  />
                  <FieldError>{errors.password?.message}</FieldError>
                </Field>
              </FieldGroup>

              {loginMutation.error && (
                <Alert variant="destructive">
                  <AlertCircle aria-hidden="true" />
                  <AlertDescription>
                    {loginMutation.error instanceof Error
                      ? loginMutation.error.message
                      : 'Login failed. Please check your credentials.'}
                  </AlertDescription>
                </Alert>
              )}

              <Button
                type="submit"
                className="w-full"
                disabled={loginMutation.isPending}
                aria-describedby="login-help-text"
              >
                {loginMutation.isPending && <Spinner data-icon="inline-start" />}
                Login as Admin
                <ArrowRight data-icon="inline-end" aria-hidden="true" />
              </Button>

              <p
                id="login-help-text"
                className="pt-2 text-center text-sm text-muted-foreground"
              >
                Students can book directly at{' '}
                <a
                  href="/book"
                  className="font-medium text-foreground underline-offset-4 hover:underline"
                >
                  /book
                </a>
              </p>
            </form>
          </CardContent>
        </Card>
      </main>
    </div>
  );
};

export default LoginPage;
