import type { Metadata } from "next";

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false,
  },
};

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-black p-6">
      <div className="mx-auto max-w-4xl bg-gradient-to-r from-pink-100 via-purple-100 to-blue-100 p-12">
        {/* Header Section */}
        <div className="mb-12 flex items-start justify-between border-b border-gray-300 pb-8">
          <div className="flex gap-6">
            {/* Logo */}
            <div className="flex h-20 w-20 items-center justify-center">
              <svg viewBox="0 0 100 100" className="h-20 w-20">
                <path
                  d="M30 30 L70 30 L70 70 L50 70 L50 50 L30 50 Z"
                  fill="black"
                />
                <circle cx="65" cy="35" r="8" fill="black" />
              </svg>
            </div>

            {/* Name and Title */}
            <div>
              <h1 className="text-4xl font-bold text-black">
                Sebastian Petravic
              </h1>
              <p className="text-xl text-gray-600">UI/UX Designer</p>
            </div>
          </div>

          {/* Contact Information */}
          <div className="text-right text-sm">
            <p className="text-gray-800">
              <span className="font-semibold">Mobile:</span> 0426502762
            </p>
            <p className="text-gray-800">
              <span className="font-semibold">Email:</span>{" "}
              sebastianpetravic@gmail.com
            </p>
            <p className="text-gray-800">
              <span className="font-semibold">Portfolio:</span>{" "}
              sebastianpetravic.com
            </p>
          </div>
        </div>

        {/* Bio Section */}
        <div className="mb-10 flex gap-8">
          <div className="w-32 flex-shrink-0">
            <h2 className="text-xl font-bold text-black">Bio</h2>
          </div>
          <div className="flex-1">
            <p className="leading-relaxed text-gray-800">
              Fuelled by a passion for designing compelling products, I have a
              desire to excel and continuously improve in my work. Always up for
              a challenge, I have worked for lean start-ups and was a member of
              the first New Zealand start-up to attend Y Combinator, the largest
              start-up accelerator in the world. From there, I worked my way up
              to Art Director and Team Lead at Appster where I oversaw the
              design of 30+ mobile and desktop apps. Currently, I lead UI/UX
              design at SaaS start-up VideoMyJob. With a deep understanding of
              user experience design and a commitment to developing as both a
              designer and a person, I am excited to see what is next in store
              for me.
            </p>
          </div>
        </div>

        {/* Skills Section */}
        <div className="mb-10 flex gap-8">
          <div className="w-32 flex-shrink-0">
            <h2 className="text-xl font-bold text-black">Skills</h2>
          </div>
          <div className="flex-1">
            <p className="leading-relaxed text-gray-800">
              UI Design, UX Design, User Research, User Testing, Sitemapping,
              Wireframing, Motion Design, Branding, Leadership, Project
              Management, Client Communication, Adobe Suite, Sketch,
              Prototyping, HTML, CSS.
            </p>
          </div>
        </div>

        {/* Experience Section */}
        <div className="flex gap-8">
          <div className="w-32 flex-shrink-0">
            <h2 className="text-xl font-bold text-black">Experience</h2>
          </div>
          <div className="flex-1 space-y-8">
            {/* Experience 1 */}
            <div>
              <h3 className="mb-2 text-lg font-bold text-black">
                Lead UI/UX Designer, VideoMyJob (January 2019 – Current)
              </h3>
              <p className="leading-relaxed text-gray-800">
                At VideoMyJob I have enjoyed working on a successful product
                where I am able to see the impact of my designs more closely. In
                this role, I have had the opportunity to do more user research,
                prototyping and testing which I&apos;ve used to influence final
                designs. Working more closely with developers and Head of
                Product has also been a growth experience.
              </p>
            </div>

            {/* Experience 2 */}
            <div>
              <h3 className="mb-2 text-lg font-bold text-black">
                Art Director & Team Lead, Appster (February 2017 – December
                2018)
              </h3>
              <p className="leading-relaxed text-gray-800">
                Promoted to Art Director after establishing myself in the team,
                I oversaw the design of 30+ mobile and web applications for
                clients such as Sony Music, Evernote and MTV. As Team Lead, I
                managed a small team of 4 designers and was responsible for
                mentoring junior designers, maintaining design systems and
                ensuring quality across all projects. This role honed my
                leadership and communication skills while working in a
                fast-paced startup environment.
              </p>
            </div>

            {/* Experience 3 */}
            <div>
              <h3 className="mb-2 text-lg font-bold text-black">
                UI/UX Designer, Appster (July 2015 – January 2017)
              </h3>
              <p className="leading-relaxed text-gray-800">
                Started as a UI/UX Designer at Appster, working on diverse
                projects across multiple industries. Gained valuable experience
                in user research, wireframing, prototyping and collaborating
                with cross-functional teams. Developed proficiency with design
                tools and established best practices for design documentation
                and handoffs to development.
              </p>
            </div>

            {/* Experience 4 */}
            <div>
              <h3 className="mb-2 text-lg font-bold text-black">
                Digital Designer, Creative Agency XYZ (March 2014 – June 2015)
              </h3>
              <p className="leading-relaxed text-gray-800">
                Worked as a Digital Designer creating compelling digital
                experiences for corporate clients. Developed skills in visual
                design, interaction design and front-end development.
                Collaborated with copywriters, developers and project managers
                to deliver high-quality digital solutions on time and within
                budget.
              </p>
            </div>
          </div>
        </div>

        {/* Education Section */}
        <div className="mt-10 flex gap-8">
          <div className="w-32 flex-shrink-0">
            <h2 className="text-xl font-bold text-black">Education</h2>
          </div>
          <div className="flex-1 space-y-6">
            <div>
              <h3 className="mb-2 text-lg font-bold text-black">
                Bachelor of Design, University of Auckland (2010 – 2013)
              </h3>
              <p className="text-gray-800">
                Specialized in Digital Design and Interactive Media. Graduated
                with honors.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
