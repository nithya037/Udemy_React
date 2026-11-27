
import card1 from "../assets/images/card1.png"
import card2 from "../assets/images/card2.png"
import card3 from "../assets/images/card3.png"
import card4 from "../assets/images/card4.png"

import G1 from "../assets/images/G1.webp"
import G2 from "../assets/images/G2.webp"
import G3 from "../assets/images/G3.jpg"
import G4 from "../assets/images/G4.webp"
import G5 from "../assets/images/G5.webp"
import G6 from "../assets/images/G6.webp"
import G7 from "../assets/images/G7.webp"
import G8 from "../assets/images/G_certi.jpeg"



// Container Components

function Container() {
    return (
        <>
            <div class="container">
                {/* <!-- Recommended Card --> */}
                <div class="recommended">
                    <h1 class="recommended__title">Trending courses</h1>
                    <p>Pick the best fit</p>
                    <div class="recommended__container">
                        {/* <!-- card1 --> */}
                        <div class="recommended__container__card">
                            <img src={card1} />
                            <h3>
                                AI Engineer Agentic Track: The Complete Agent & MCP Course
                            </h3>
                            <p>Master AI Agents in 30 days</p>

                            <div class="recommended__container__card-footer">
                                <div class="recommended__container__card-rating">
                                    <div class="r1">Bestseller</div>
                                    <div class="r2">⭐ 4.7</div>
                                    <div class="r3">50,046 ratings</div>
                                </div>

                                <div class="recommended__container__card-pricing">
                                    <div class="p1">₹480</div>
                                    <div class="p2">₹799.00</div>
                                </div>
                            </div>
                        </div>
                        {/* <!-- card2 --> */}
                        <div class="recommended__container__card">
                            <img src={card2} />
                            <h3>
                                AI Engineer Core Track: LLM Engineering, RAG, QLoRA, Agents
                            </h3>
                            <p>Become an LLM Engineer in 8 weeks</p>
                            <div class="recommended__container__card-footer">
                                <div class="recommended__container__card-rating">
                                    <div class="r1">Bestseller</div>
                                    <div class="r2">⭐ 4.6</div>
                                    <div class="r3">43,726 ratings</div>
                                </div>

                                <div class="recommended__container__card-pricing">
                                    <div class="p1">₹999</div>
                                    <div class="p2">₹3,899.00</div>
                                </div>
                            </div>
                        </div>
                        {/* <!-- card3 --> */}
                        <div class="recommended__container__card">
                            <img src={card3} />
                            <h3>AI Coder: Complete Claude Code & Coding Agents Course</h3>
                            <p>Master Vibe Coding with AI Coding Agents</p>
                            <div class="recommended__container__card-footer">
                                <div class="recommended__container__card-rating">
                                    <div class="r1">Bestseller</div>
                                    <div class="r2">⭐ 4.6</div>
                                    <div class="r3">12,806 ratings</div>
                                </div>

                                <div class="recommended__container__card-pricing">
                                    <div class="p1">₹399</div>
                                    <div class="p2">₹599.00</div>
                                </div>
                            </div>
                        </div>
                        {/* <!-- card4 --> */}
                        <div class="recommended__container__card">
                            <img src={card4} />
                            <h3>
                                The AI Engineer Course 2026: Complete AI Engineer Bootcamp
                            </h3>
                            <p>Master AI Agents in 30 days</p>
                            <div class="recommended__container__card-footer">
                                <div class="recommended__container__card-rating">
                                    <div class="r1">Bestseller</div>
                                    <div class="r2">⭐ 4.5</div>
                                    <div class="r3">25,089 ratings</div>
                                </div>

                                <div class="recommended__container__card-pricing">
                                    <div class="p1">₹3599</div>
                                    <div class="p2">₹5699</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="topic">
                    <h1 class="topic__title">Skills to transform your career and life</h1>
                    <p>
                        From critical workplace skills to technical topics, Udemy supports
                        your professional development.
                    </p>
                    <div class="topic__container">
                        <p>Python</p>
                        <p>Microsoft Excel</p>
                        <p>Project Management</p>
                        <p>Blender</p>
                        <p>Java</p>
                        <p>Data Modeling</p>
                        <p>3D & Animation</p>
                        <p>Digital Marketing</p>
                        <p>Data Science</p>
                        <p>Game Development</p>
                        <p>Web Development</p>
                        <p>Ethical Hacking</p>
                    </div>
                    <div class="topic">
                        <h1 class="topic__title">Certificate path – 8 course series</h1>
                        <p>
                            Through 20+ hands-on activities, you’ll build a portfolio of
                            job-ready solutions you can use at work, right away.
                        </p>
                        <div class="recommended__container">
                            {/* <!-- card1 --> */}
                            <div class="recommended__container__card">
                                <img src={G1} />
                                <h3>AI Fundamentals</h3>
                                <p>Course 1 of 7</p>
                            </div>

                            {/* <!-- card2 --> */}
                            <div class="recommended__container__card">
                                <img src={G2} />
                                <h3>AI for Brainstorming and Planning</h3>
                                <p>Course 2 of 7</p>
                            </div>

                            {/* <!-- card3 --> */}
                            <div class="recommended__container__card">
                                <img src={G3} />
                                <h3>AI for Research and Insights</h3>
                                <p>Course 3 of 7</p>
                            </div>

                            {/* <!-- card4 --> */}
                            <div class="recommended__container__card">
                                <img src={G4} />
                                <h3>AI for Writing and Communicating</h3>
                                <p>Course 4 of 7</p>
                            </div>

                            {/* <!-- card5 --> */}
                            <div class="recommended__container__card">
                                <img src={G5} />
                                <h3>AI for Content Creation</h3>
                                <p>Course 5 of 7</p>
                            </div>

                            {/* <!-- card6 --> */}
                            <div class="recommended__container__card">
                                <img src={G6} />
                                <h3>AI for Data Analysis</h3>
                                <p>Course 6 of 7</p>
                            </div>

                            {/* <!-- card7 --> */}
                            <div class="recommended__container__card">
                                <img src={G7} />
                                <h3>AI for App Building</h3>
                                <p>Course 7 of 7</p>
                            </div>

                            {/* <!-- card8 --> */}
                            <div class="recommended__container__card">
                                <img src={G8} />
                                <h3>Google AI Professional Certificate</h3>
                                <p>Earn a certificate</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Container;
