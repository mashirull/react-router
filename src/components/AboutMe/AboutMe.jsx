import React from 'react'
import style from "./AboutMe.module.css"
const AboutMe = () => {
    return (
        <div className={style['aboutContainer']}>
            <h1>About Me.</h1>
            <p> My name is Md Mashirul Haque, and I am from Palamu, Jharkhand. I am currently pursuing a Bachelor of Computer Applications (BCA) from Manipal University Jaipur, with a strong interest in building a career in web development.
                I have a solid foundation in HTML, CSS, and JavaScript, along with experience in frontend frameworks such as React. On the backend side, I have basic knowledge of Node.js, Express.js, APIs, and SQL.

                At present, I am gaining practical experience through an internship at Cepialabs, where I am working to enhance my skills and apply my learning in real-world projects. My goal is to become a skilled full-stack web developer and contribute to creating efficient, user-friendly digital solutions.

                Do you want me to also make a shorter, one-paragraph version that’s ideal for LinkedIn or a portfolio website? That would make it punchier.</p>
        </div>
    )
}

export default AboutMe