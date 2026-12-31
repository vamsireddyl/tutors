import { LoginForm } from "@/components/Auth";

export const metadata = { title: "Student log in" };

export default function Page() {
  return <LoginForm role="student" />;
}
