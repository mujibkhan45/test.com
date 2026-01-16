 import styles from "./about.module.css";
 import { Cookie } from "next/font/google";

 const cookie =Cookie({
  weight:["400"],
 })
 function page() {
  return <h1 className={`${cookie.className} ${styles.main_heading} text-7xl text-center`}>About &times; page</h1>;
  
}
export default page;