import AuthSandbox from "@/components/auth-sandbox";
export const metadata = { title: "Create account | Feint", description: "Generate a Feint sandbox API credential." };
export default function SignUpPage() { return <AuthSandbox mode="signup" />; }
