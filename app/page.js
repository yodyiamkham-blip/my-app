import Image from "next/image";
//import Counter from "./components/Counter";

//let myCss = {
//  fonSize: 1000,
//  color: 'red'
//}
//function Header(){
//  return (
//    <>
//    <p>style={myCss}GG</p>
//    </>
//  );
//}

function Footer(){
  return (
    <>
    <p>And die</p>
    </>
  );
}

export default function Home() {
  return (
    <div>
      
      <p>Game Over</p>
        <Footer />
    </div>
  );
}
