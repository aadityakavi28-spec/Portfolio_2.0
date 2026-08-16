import React from 'react';
import './MyWork.css';

import theme_pattern from '../../assets/theme_pattern.svg';
import mywork_data from '../../assets/mywork_data';

import { FiArrowUpRight } from 'react-icons/fi';
import { useNavigate } from 'react-router-dom';

const MyWork = () => {

    const navigate = useNavigate();

    // Show only first 3 projects on homepage
    const mainProjects = mywork_data.slice(0, 3);

    return (
        <div id="projects" className="mywork">

            {/* ================= TITLE ================= */}

            <div className="mywork-title">

                <h1>Projects</h1>

                <img
                    src={theme_pattern}
                    alt=""
                />

            </div>


            {/* ================= PROJECTS ================= */}

            <div className="mywork-container">

                {mainProjects.map((work) => (

                    <div
                        className="project-card"
                        key={work.w_no}
                    >

                        {/* PROJECT IMAGE */}

                        <img
                            src={work.w_img}
                            alt={work.w_name}
                        />


                        {/* HOVER CONTENT */}

                        <div className="project-overlay">

                            <div className="project-info">

                                <div className="project-text">

                                    <h2>
                                        {work.w_name}
                                    </h2>

                                    <p>
                                        {work.description}
                                    </p>

                                </div>


                                {/* ARROW LINK */}

                                <a
                                    href={work.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="project-arrow"
                                    aria-label={`View ${work.w_name}`}
                                >

                                    <FiArrowUpRight />

                                </a>

                            </div>

                        </div>

                    </div>

                ))}

            </div>


            {/* ================= VIEW MORE ================= */}

            <button
                className="mywork-showmore"
                onClick={() => navigate('/projects')}
            >

                <span>
                    View More
                </span>

                <FiArrowUpRight />

            </button>

        </div>
    );
};

export default MyWork;