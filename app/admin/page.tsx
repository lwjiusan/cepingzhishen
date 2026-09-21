import type { Metadata } from "next";
import AdminClient from "./admin-client";

export const metadata: Metadata = { title: "创作后台｜测评之神" };
export default function AdminPage(){ return <AdminClient/> }
