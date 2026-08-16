import React from "react";
import "./AllProjects.css";

import theme_pattern from "../../assets/theme_pattern.svg";
import mywork_data from "../../assets/mywork_data";

import { FiArrowUpRight, FiArrowLeft } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

const AllProjects = () => {

    const navigate = useNavigate();

    return (
        <div className="all-projects">

            {/* ================= HEADER ================= */}

            <div className="all-projects-header">

                <button
                    className="projects-back"
                    onClick={() => navigate("/")}
                >
                    <FiArrowLeft />
                    <span>Back</span>
                </button>


                <div className="all-projects-title">

                    <h1>All Projects</h1>

                    <img
                        src={theme_pattern}
                        alt=""
                    />

                </div>


                <p>
                    A collection of projects I've built and worked on.
                </p>

            </div>


            {/* ================= PROJECTS ================= */}

            <div className="all-projects-container">

                {mywork_data.map((work) => (

                    <div
                        className="all-project-card"
                        key={work.w_no}
                    >

                        {/* PROJECT IMAGE */}

                        <img
                            src={work.w_img}
                            alt={work.w_name}
                        />


                        {/* HOVER OVERLAY */}

                        <div className="all-project-overlay">

                            <div className="all-project-info">

                                <div className="all-project-text">

                                    <h2>
                                        {work.w_name}
                                    </h2>

                                    <p>
                                        {work.description}
                                    </p>

                                </div>


                                {/* PROJECT LINK */}

                                <a
                                    href={work.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="all-project-arrow"
                                    aria-label={`View ${work.w_name}`}
                                >

                                    <FiArrowUpRight />

                                </a>

                            </div>

                        </div>

                    </div>

                ))}

            </div>

        </div>
    );
};

export default AllProjects;