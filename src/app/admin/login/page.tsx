import { Masthead, Footer } from "@/components/Brand";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/session";
import LoginForm from "./LoginForm";

export default async function Login() {
  if (await getSession()) redirect("/admin");
  return (
    <>
      <Masthead admin />
      <main className="grid min-h-[55vh] place-items-center px-5 py-10"><LoginForm /></main>
      <Footer />
    </>
  );
}
