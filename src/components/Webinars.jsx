import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import "./Webinars.css";

const webinars = [
  {
    id: 1,
    title:
      "Webinar: HPC101 - Kickoff Your Journey Webinar: Toubkal Supercomputer - Powering Morocco's HPC Future",
    speakers: [
      "Dr. Safae Bourhnane",
      "Dr. Lahcen Laayouni",
      "Dr. Imad Kissami",
    ],
    roles: [
      "High Performance Computing Specialist, Leibniz Institute for Natural Product Research and Infection Biology - Hans Knöll Institute ",
      "Full-Time Professor at Al Akhawayn University",
      "Assistant Professor at UM6P",
    ],
    date: "OCTOBER 9TH, 2024",
    link: "https://www.youtube.com/watch?v=_PO5g6lC4W4&t=1221s&ab_channel=MoroccoHPC",
  },
  {
    id: 2,
    title: "Webinar: Large Vision Model Parallelization on HPC Systems",
    speakers: ["Dr. Vijeta Sharma", "Dr. Safae Bourhnane"],
    roles: [
      "Scientist, Norwegian University of Science & Technology (NTNU), Norway",
      "Scientific Computing Team Leader at the National Center for Scientific and Technical Research (CNRST)",
    ],
    date: "OCTOBER 22TH, 2024",
    link: "https://www.youtube.com/watch?v=Ikm_aSJ7U7g&ab_channel=MoroccoHPC",
  },
  {
    id: 3,
    title:
      "Webinar: HPC in Morocco - A Look at the Marwan Supercomputing Center",
    speakers: [
      "Bouchra Rahim",
      "Dr. Safae Bourhnane",
      "Dr. Lahcen Laayouni",
      "Dr. Imad Kissami",
    ],
    roles: [
      "Scientific Computing Team Leader at the National Center for Scientific and Technical Research (CNRST)",
      "High Performance Computing Specialist, Leibniz Institute for Natural Product Research and Infection Biology - Hans Knöll Institute ",
      "Full-Time Professor at Al Akhawayn University",
      "Assistant Professor at UM6P",
    ],
    date: "NOVEMBER 8TH, 2024",
    link: "https://www.youtube.com/live/3iosdN51oUo?si=snyeB88HX4RfgZV0",
  },
  {
    id: 4,
    title: "Webinar: Toubkal Supercomputer - Powering Morocco's HPC Future",
    speakers: ["Dr. Robert Basmadjian", "Dr. Safae Bourhnane"],
    roles: [
      "Associate Professor at College of Computing UM6P/ Head of Toubkal Supercomputer",
      "Scientific Computing Team Leader at the National Center for Scientific and Technical Research (CNRST)",
    ],
    date: "NOVEMBER 22TH, 2024",
    link: "https://www.youtube.com/watch?v=gB8_Mr-mb0o&ab_channel=MoroccoHPC",
  },
  {
    id: 5,
    title: "Webinar: Safe and Guaranteed Learning-based Control of Cyber-physical Systems",
    speakers: ["Dr. Adnane Saoud ", "Dr. Safae Bourhnane"],
    roles: [
      "Associate Professor",
      "Scientific Computing Team Leader at the National Center for Scientific and Technical Research (CNRST)",
    ],
    date: "JANUARY 17TH, 2025",
    link: "https://www.youtube.com/watch?v=iiQqzxMZGTI",
  },
  {
    id: 6,
    title: "Webinar: Cybersecurity in High-Performance Computing (HPC) - Challenges and Best Practices",
    speakers: ["Dr. Imad Kissami", "Dr. Hanane Lamaazi"],
    roles: [
      "Assistant Professor at UM6P",
      "Assistant Professor at UAE university ",
    ],
    date: "FEBRUARY 7TH, 2025",
    link: "https://www.youtube.com/watch?v=1Z0AjBimIP0",
  },
  {
    id: 7,
    title: "Webinar: Enhancing High-Performance Computing with Software-Defined Networking",
    speakers: ["Dr. Safae Bourhnane", "Dr. Najm Naji"],
    roles: [
      "High Performance Computing Specialist, Leibniz Institute for Natural Product Research and Infection Biology - Hans Knöll Institute  ",
      "Ph.D",
    ],
    date: "FEBRUARY 21TH, 2025",
    link: "https://www.youtube.com/watch?v=ib4oagENMbM",
  },
  {
    id: 8,
    title: "Webinar: A cocktail of Tools to Manage an HPC Cluster in a Flexible and Automated Way",
    speakers: ["Dr. Imad Kissami", "Dr. Nicolas Greneche"],
    roles: [
      "Assistant Professor at UM6P",
      "Head of research support at University Sorbonne Paris",
    ],
    date: "APRIL 18TH, 2025",
    link: "https://www.youtube.com/watch?v=UXQmFpAJhKw",
  },
  {
    id: 9,
    title: "Webinar: AI Inference at Speed: How SambaNova Is Redefining Sovereign AI Infrastructure Beyond GPUs",
    speakers: ["Dr. Safae Bourhnane", "Dr. Soufiane Chami"],
    roles: [
      "High Performance Computing Specialist, Leibniz Institute for Natural Product Research and Infection Biology - Hans Knöll Institute  ",
      "AI Solutions Engineer ",
    ],
    date: "MAY 2ND, 2025",
    link: "https://www.youtube.com/watch?v=Rjsbvsgv80A",
  },
  {
    id: 10,
    title: "Webinar: From Simulation to Prediction: How HPC Powers the Future of AI",
    speakers: ["Dr. Safae Bourhnane", "Dr. Sara El Ateif"],
    roles: [
      "High Performance Computing Specialist, Leibniz Institute for Natural Product Research and Infection Biology - Hans Knöll Institute  ",
      "Big Data and AI Assistant Professor",
    ],
    date: "JULY 4TH, 2025",
    link: "https://www.youtube.com/watch?v=4G8vPx1K0ow",
  },
];


function Webinars() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <div className="flex-grow relative wb-section bg-cover bg-center bg-no-repeat mt-16 p-8">
        {/* Heading with Black Background */}
        <div className="bg-black p-4 mb-6 mx-auto justify-center text-center">
          <span className="text-white text-4xl font-bold">OUR</span>{" "}
          <span className="text-blue-400 text-4xl font-bold">WEBINARS</span>
        </div>

        {/* Webinar Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-8 bg-opacity-80 p-6 rounded-lg">
          {webinars.map((webinar, index) => (
            <div
              key={webinar.id}
              className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition animate-fadeInUp"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="flex flex-col h-full">
                <a
                  href={webinar.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xl font-bold mb-4 text-blue-600 hover:text-blue-700 transition-colors duration-200"
                >
                  {webinar.title}
                </a>
                <div className="flex-grow">
                  {webinar.speakers.map((speaker, i) => (
                    <div key={i} className="mb-3">
                      <p className="text-md font-semibold text-gray-800">
                        {speaker}
                      </p>
                      <p className="text-sm text-gray-600 italic">{webinar.roles[i]}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-4 space-y-3">
                  <p className="text-gray-700 font-medium border-t pt-3">{webinar.date}</p>
                  <a
                    href={webinar.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center w-full px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors duration-200 space-x-2"
                  >
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/>
                    </svg>
                    <span>Watch on YouTube</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default Webinars;
