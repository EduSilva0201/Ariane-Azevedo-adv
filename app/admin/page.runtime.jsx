
import Editor from "./editor";
import "./admin.css";

export const metadata = {
  title: "Painel administrativo | Ariane Pastana",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return <Editor />;
}
