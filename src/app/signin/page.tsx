import AuthSandbox from "@/components/auth-sandbox";
export const metadata = { title: "Sign in | Feint", description: "Access the Feint developer sandbox." };
export default function SignInPage() { return <AuthSandbox mode="signin" />; }
