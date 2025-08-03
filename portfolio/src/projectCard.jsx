import React, { useEffect, useState } from "react";

function ProjectCard({ project, isOpen, toggleOpen }) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-6">
      <button
        className="text-left w-full text-xl font-semibold text-blue-600 hover:underline"
        onClick={() => toggleOpen(project.id)}
      >
        {project.name}
      </button>
      {isOpen && (
        <div className="mt-4 flex gap-6">
            <div>
                <p className="mb-2 text-gray-700">{project.description}</p>
                {   project.live &&
                    <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 hover:underline font-semibold p-2"
                    >
                    View Project
                </a>}
                <a
                    href={project.code}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-500 hover:underline font-semibold p-2"
                    >
                    View Code
                </a>
            </div>
            <div>
                {
                    project.image && <img src={project.image} alt={project.name} className="rounded-xl mb-2" />

                }
            </div>
        </div>
      )}
    </div>
  );
}

export default ProjectCard