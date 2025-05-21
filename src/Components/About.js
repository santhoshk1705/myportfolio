import aboutme from '../asects/about.png'
export default function About(){

    const config={
       line1:"* Hi, I'm Santhosh Kamalakannan, a passionate Full Stack Web Developer with a strong focus on building beautiful, responsive websites using React.js and Tailwind CSS.",
       line2:"* I have hands-on experience with a wide range of frontend technologies including HTML, CSS, Bootstrap, Tailwind CSS, JavaScript, and React.js. ",
       line3:'* I know BackEnd Like Core Java, Oracle SQL, and MongoDB(Basic).',
       line4:"* I'm also proficient in version control using Git and GitHub, which I use to manage my projects , collaborate with other developers, and track code changes efficiently."
    }

    return <section id='about'className='flex  flex-col bg-secondary px-5 md:flex-row'>
        <div className='md:w-1/2 py-5'>
            <img  src={aboutme}  alt=""/>
        </div>
        <div className='md:w-1/2 flex justify-center ' >
        <div className='flex flex-col justify-center '>
            <h1 className='text-5xl text-white border-b-4 border-color  w-[170] font-bold w-[240px] '>About Me</h1>
            <p className='text-white text-3xl py-4'>{config.line1} </p>
            <p className='text-white text-3xl py-4 inline-block'>{config.line2} </p>
            <p className='text-white text-3xl py-4'>{config.line3}</p>
            <p className='text-white text-3xl py-4'>{config.line4}</p>
          
            </div>
        </div>
    </section>
}