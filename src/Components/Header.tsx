import Link from "next/link"




export default function Header () {

   return(
      <>
          <header>
                     <h1 className="titleHeader">Space Weather</h1> 
                   <nav 
                   aria-label="Navegación principal"  
                   className="navHeader"> 
                    <Link href="#">CME </Link>
                    <Link href="#">GST </Link>
                    <Link href="#">SEP </Link>
                   </nav>        
          </header>
      </> 
   )
}