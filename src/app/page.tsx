import { redirect } from "next/navigation";

// The proxy already sends "/" to the board, this is a fallback
export default function Home() {
  redirect("/board");
}
