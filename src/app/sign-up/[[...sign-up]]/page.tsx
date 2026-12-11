import { SignUp } from "@clerk/nextjs";
import AuthLayout from "@/components/auth/AuthLayout";
import { clerkAppearance } from "@/components/auth/clerkAppearance";

export default function SignUpPage() {
  return (
    <AuthLayout>
      <SignUp appearance={clerkAppearance} />
    </AuthLayout>
  );
}
