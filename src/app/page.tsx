import { PageMotion } from '@/components/motion';
import { Navbar } from '@/components/navbar';
import { Hero, SelectedWork, Experience, TechStack, About, ContactCTA, Footer } from '@/components/portfolio';
export default function Home(){return <><a className="skip-link" href="#conteudo">Pular para o conteúdo</a><Navbar/><main id="conteudo"><Hero/><SelectedWork/><Experience/><TechStack/><About/><ContactCTA/></main><Footer/><PageMotion/></>}
