export const metadata ={
 title: "Services | Nexcore b3",
 description: "This is the services page of nexcore b3",
 keywords: ["services", "next.js", "react", "javascript"],
 authors:[
  {name:"Kaif", url:"https://www.kaif.com"},
  {name:"faiz", url:"https://www.faiz.com"},
 ],

}
import Image from "next/image";
 function page() {
  return (
    <div>
    <h1>Service page</h1>
    {/* <img src="/car.jpg" alt="car image" width={2000} height={2000}/> */}
    <Image src="/car.jpg" alt="car image" width={2000} height={2000} quality={50} loading="lazy" palceholder="blur" blurDataURL="/blur.jpg"/>

    </div>
  )
}
  
export default page;