import { useNavigate } from 'react-router-dom';
import { ShieldAlert } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

const UnauthorizedPage = () => {
  const navigate = useNavigate();

  const handleGoBack = () => {
    navigate(-1);
  };

  const handleGoHome = () => {
    navigate('/login');
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/40 p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-full bg-muted">
            <ShieldAlert className="size-8 text-destructive" />
          </div>
          <CardTitle className="text-foreground">Access Denied</CardTitle>
          <CardDescription>
            You don't have permission to access this page
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg bg-muted p-4">
            <h3 className="mb-2 font-semibold text-foreground">What happened?</h3>
            <p className="text-sm text-muted-foreground">
              The page you're trying to access requires specific permissions.
              This could be because:
            </p>
            <ul className="mt-2 flex list-inside list-disc flex-col gap-1 text-sm text-muted-foreground">
              <li>You're not logged in</li>
              <li>Your account doesn't have the required role</li>
              <li>The page is restricted to administrators only</li>
            </ul>
          </div>
        </CardContent>
        <CardFooter className="gap-2">
          <Button
            variant="outline"
            onClick={handleGoBack}
            className="flex-1"
          >
            Go Back
          </Button>
          <Button
            variant="default"
            onClick={handleGoHome}
            className="flex-1"
          >
            Go to Login
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
};

export default UnauthorizedPage;
