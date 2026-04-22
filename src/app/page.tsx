import Image from "next/image";
import styles from "./page.module.css";
import Header from "@/Components/Header";
import SolarCanvas from "@/Components/SolarCanvas";

export default function Home() {
  return ( 
    <>
    <Header/>
    <SolarCanvas/>
    </>
  );
}
