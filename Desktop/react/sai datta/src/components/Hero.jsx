import profile  from '../assets/profile.svg.svg';
function Hero(){
    return (
        <section className ="hero">
            <div className = "hero-text">
                <h2>Hi! this is Sai datta bhaavan</h2>
                <h3>•CSBS undergraduate •Pre-final year •web technology enthusiast •aspiring software/ai engineer</h3>
                <br></br>
                <p>
                    So i am currently in 3rd year pursuing computer science and business systems degree in b.tech from
                    Rajalakshmi Engineering College(REC).I am passionate towards web development and recently learnt React.And really looking forward for learning more and integration of AI/ML skills with this.
                </p>
                <div className="hero-buttons">
                    <button className= "btn-primary">Hire me</button>
                    <button className ="btn-secondary">My Resume</button>
                </div>
            </div>
            <div className = "hero-image">
                <img src ={profile} alt ="profile-pic"/>
            </div>

        </section>
    );
}
export default Hero;