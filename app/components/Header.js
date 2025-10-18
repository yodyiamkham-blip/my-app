import Header from "./components/Header";

let myCss = {
  fonSize: 1000,
  color: 'red'
}
function Header(){
  return (
    <>
    <p>style={myCss}GG</p>
    </>
  );
}

export default function Home() {
  return (
    <div>
      <Header />            
    </div>
  );
}
