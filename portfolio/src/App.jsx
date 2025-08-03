import React, { useEffect, useState } from "react";
import ProjectCard from "./projectCard";



function App() {

  const [projects, setProjects] = useState([]);
  const [data,setData] = useState([])
  const [openProjectId, setOpenProjectId] = useState(null);

  useEffect(() => {
    fetch("/projects.json")
      .then((res) => res.json())
      .then((data) => setProjects(data));
    fetch("/data.json")
      .then((res) => res.json())
      .then((data) => setData(data));
  }, []);

  const toggleOpen = (id) => {
    setOpenProjectId(openProjectId === id ? null : id);
  };

  return (
    <div>

    <header className="text-center mb-12 sticky top-0 p-4 border-b backdrop-blur-xl">
      <h1 className="text-4xl font-bold mb-2">Godwin K</h1>
      <p className="text-lg text-gray-600">AI\ML Engineer</p>
    </header>
      <div className="min-h-screen bg-gray-100 p-8">

        <section className="mb-12">
          <div className="bg-white rounded-2xl shadow-md p-6">
            <h2 className="text-xl font-semibold mb-2">About Me</h2>
            <p>
            Motivated AI/ML Engineer with a strong foundation in Machine Learning, Deep Learning, and Full Stack Development. 
            Proficient in Python, data analysis, and building scalable AI-driven applications. 
             Passionate about leveraging advanced algorithms, data structures, and cloud technologies to solve complex problems and deliver innovative solutions in collaborative, fast-paced environments
            </p>
          </div>

          {data.skills && (
            <div className="bg-white rounded-2xl shadow-md p-6 mt-6">
              <h2 className="text-xl font-semibold mb-4">Skills</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {Object.entries(data.skills).map(([category, skillSet]) => (
                  <div key={category}>
                    <h3 className="font-semibold text-gray-700 mb-1">{category.replace(/\\/, '/')}</h3>
                    <p className="text-gray-600 text-sm">{skillSet}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {data.internship && (
            <div className="bg-white rounded-2xl shadow-md p-6 mt-6">
              <h2 className="text-xl font-semibold mb-4">Internship</h2>
              <div>
                <h3 className="text-lg font-semibold">{data.internship.role}</h3>
                <p className="text-gray-700">{data.internship.organization}</p>
                <p className="text-sm text-gray-600 mb-2">{data.internship.duration}</p>
                <ul className="list-disc list-inside text-gray-600 text-sm space-y-1">
                  {data.internship.description.split('\n').map((point, idx) => (
                    <li key={idx}>{point}</li>
                  ))}
                </ul>
              </div>
            </div>
          )}

        </section>

        <section>
          <h2 className="text-2xl font-bold mb-4">Projects</h2>
          <div className="flex flex-col gap-4">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                isOpen={openProjectId === project.id}
                toggleOpen={toggleOpen}
              />
            ))}
          </div>
        </section>

        {data.education && (
          <div className="bg-white rounded-2xl shadow-md p-6 mt-6">
            <h2 className="text-xl font-semibold mb-4">Education</h2>
            <div className="flex flex-col gap-4">
              {data.education.map((edu, index) => (
                <div key={index} className="border-l-4 border-blue-600 pl-4">
                  <h3 className="text-lg font-semibold">{edu.degree}</h3>
                  <p className="text-gray-700">{edu.institute}</p>
                  <p className="text-sm text-gray-600">{edu.year}</p>
                  <p className="text-sm text-gray-600 font-medium">Score: {edu.score}</p>
                </div>
              ))}
            </div>
          </div>
        )}
        

      </div>
        <footer className=" bg-white shadow z-10 p-6 ">
          <h2 className="text-xl font-semibold mb-2">Contact</h2>
          <p>Email: <a href="mailto:godwindass14@gmail.com" target="_blank">godwindass14@gmail.com</a></p>
          <p>LinkedIn: <a href="linkedin.com/in/godwin-k-987313284" target="_blank">linkedin.com/in/godwin-k-987313284</a> </p>
          <p>Github <a href="https://github.com/GODWIN-projects" target="_blank">https://github.com/GODWIN-projects</a> </p>
          <p>Mobile: +91 7358178492</p>
          <a href="/Resume.pdf" download>

            <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700">
              Download Resume
            </button>
          </a>
        </footer>
    </div>
  )
}

export default App
