// 📁 frontend/src/pages/LandingPage.jsx

import { motion } from "framer-motion";

import {
  Brain,
  GraduationCap,
  Rocket,
  CheckCircle2,
  Star,
  PlayCircle,
  BookOpen,
  BarChart3,
  Users
} from "lucide-react";

export default function LandingPage() {

  const features = [
    {
      icon: <Brain size={32} />,
      title: "AI Tutor",
      desc: "Learn concepts step-by-step with intelligent AI explanations."
    },
    {
      icon: <GraduationCap size={32} />,
      title: "Career Guidance",
      desc: "Get AI-powered career roadmaps and skill analysis."
    },
    {
      icon: <BookOpen size={32} />,
      title: "Exam Preparation",
      desc: "Practice quizzes, mock tests, and smart revision plans."
    },
    {
      icon: <BarChart3 size={32} />,
      title: "Progress Tracking",
      desc: "Track your learning journey and performance analytics."
    }
  ];

  const testimonials = [
    {
      name: "Rahul Sharma",
      text: "VidyaMitra AI helped me improve my exam preparation dramatically."
    },
    {
      name: "Sneha Reddy",
      text: "The AI tutor explains concepts better than traditional notes."
    },
    {
      name: "Arjun Kumar",
      text: "Career guidance and AI roadmap features are amazing."
    }
  ];

  const plans = [
    {
      name: "Free",
      price: "₹0",
      features: [
        "5 AI Questions / day",
        "Basic Dashboard",
        "Limited Features"
      ]
    },
    {
      name: "Pro Monthly",
      price: "₹1649/month",
      features: [
        "Unlimited AI",
        "PDF AI",
        "Resume AI",
        "Live Classroom"
      ]
    },
    {
      name: "Annual",
      price: "₹19799/year",
      features: [
        "Everything Included",
        "Priority AI",
        "Premium Support",
        "Advanced Analytics"
      ]
    }
  ];

  return (

    <div className="
      min-h-screen
      bg-slate-950
      text-white
      overflow-hidden
    ">

      {/* ================= NAVBAR ================= */}

      <nav className="
        flex
        justify-between
        items-center
        px-6
        md:px-16
        py-6
      ">

        <h1 className="
          text-2xl
          md:text-3xl
          font-extrabold
          bg-gradient-to-r
          from-cyan-400
          to-purple-500
          bg-clip-text
          text-transparent
        ">
          VidyaMitra AI 🚀
        </h1>

        <button className="
          bg-cyan-500
          hover:bg-cyan-400
          transition
          px-5
          py-2
          rounded-xl
          font-semibold
          text-black
        ">
          Start Free
        </button>

      </nav>

      {/* ================= HERO SECTION ================= */}

      <section className="
        px-6
        md:px-16
        py-20
        grid
        lg:grid-cols-2
        gap-16
        items-center
      ">

        {/* LEFT */}

        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >

          <div className="
            inline-flex
            items-center
            gap-2
            bg-white/10
            border
            border-white/10
            px-4
            py-2
            rounded-full
            mb-6
          ">
            <Rocket size={18} />
            <span>Next Generation AI Learning</span>
          </div>

          <h1 className="
            text-5xl
            md:text-7xl
            font-black
            leading-tight
            mb-6
          ">
            Your Personal
            <span className="
              bg-gradient-to-r
              from-cyan-400
              to-purple-500
              bg-clip-text
              text-transparent
            ">
              {" "}AI Tutor
            </span>
          </h1>

          <p className="
            text-slate-300
            text-lg
            md:text-xl
            leading-relaxed
            mb-8
            max-w-2xl
          ">
            Learn smarter with AI-powered tutoring,
            career guidance, live classrooms,
            exam preparation, and personalized
            learning paths.
          </p>

          {/* HERO POINTS */}

          <div className="
            flex
            flex-col
            gap-4
            mb-10
          ">

            <div className="flex items-center gap-3">
              <CheckCircle2 className="text-cyan-400" />
              <span>Learn Faster</span>
            </div>

            <div className="flex items-center gap-3">
              <CheckCircle2 className="text-cyan-400" />
              <span>Get Career Guidance</span>
            </div>

            <div className="flex items-center gap-3">
              <CheckCircle2 className="text-cyan-400" />
              <span>Crack Exams Easily</span>
            </div>

          </div>

          {/* BUTTONS */}

          <div className="
            flex
            flex-wrap
            gap-5
          ">

            <button className="
              bg-cyan-500
              hover:bg-cyan-400
              text-black
              px-8
              py-4
              rounded-2xl
              font-bold
              text-lg
              transition
              shadow-lg
            ">
              Start Free
            </button>

            <button className="
              border
              border-white/20
              hover:bg-white/10
              px-8
              py-4
              rounded-2xl
              font-bold
              text-lg
              transition
              flex
              items-center
              gap-3
            ">
              <PlayCircle />
              Watch Demo
            </button>

          </div>

        </motion.div>

        {/* RIGHT */}

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >

          <div className="
            bg-white/10
            border
            border-white/10
            backdrop-blur-xl
            rounded-3xl
            p-8
            shadow-2xl
          ">

            <div className="
              flex
              items-center
              gap-4
              mb-8
            ">

              <div className="
                w-14
                h-14
                rounded-2xl
                bg-cyan-500/20
                flex
                items-center
                justify-center
              ">
                <Brain className="text-cyan-400" />
              </div>

              <div>
                <h3 className="font-bold text-xl">
                  AI Tutor Active
                </h3>

                <p className="text-slate-400">
                  Ready to teach 24/7
                </p>
              </div>

            </div>

            <div className="
              bg-slate-900
              rounded-2xl
              p-6
              border
              border-white/10
            ">

              <p className="text-slate-300 mb-4">
                Explain Newton's Laws in simple terms
              </p>

              <div className="
                bg-cyan-500/10
                border
                border-cyan-500/20
                rounded-xl
                p-4
              ">

                <p className="text-cyan-300">
                  Newton's laws explain how motion works...
                </p>

              </div>

            </div>

          </div>

        </motion.div>

      </section>

      {/* ================= FEATURES ================= */}

      <section className="
        px-6
        md:px-16
        py-24
      ">

        <div className="text-center mb-20">

          <h2 className="
            text-4xl
            md:text-5xl
            font-black
            mb-6
          ">
            Powerful AI Features
          </h2>

          <p className="
            text-slate-400
            text-lg
          ">
            Everything students need in one platform.
          </p>

        </div>

        <div className="
          grid
          md:grid-cols-2
          lg:grid-cols-4
          gap-8
        ">

          {features.map((feature, index) => (

            <motion.div
              key={index}
              whileHover={{ y: -10 }}
              className="
                bg-white/10
                border
                border-white/10
                backdrop-blur-lg
                rounded-3xl
                p-8
                transition
              "
            >

              <div className="
                text-cyan-400
                mb-6
              ">
                {feature.icon}
              </div>

              <h3 className="
                text-2xl
                font-bold
                mb-4
              ">
                {feature.title}
              </h3>

              <p className="text-slate-400">
                {feature.desc}
              </p>

            </motion.div>

          ))}

        </div>

      </section>

      {/* ================= TESTIMONIALS ================= */}

      <section className="
        px-6
        md:px-16
        py-24
      ">

        <div className="text-center mb-20">

          <h2 className="
            text-4xl
            font-black
            mb-6
          ">
            Student Success Stories
          </h2>

        </div>

        <div className="
          grid
          md:grid-cols-3
          gap-8
        ">

          {testimonials.map((item, index) => (

            <div
              key={index}
              className="
                bg-white/10
                border
                border-white/10
                rounded-3xl
                p-8
              "
            >

              <div className="
                flex
                gap-1
                mb-4
              ">

                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="
                      text-yellow-400
                      fill-yellow-400
                    "
                    size={18}
                  />
                ))}

              </div>

              <p className="
                text-slate-300
                mb-6
              ">
                "{item.text}"
              </p>

              <div className="
                flex
                items-center
                gap-3
              ">

                <Users className="text-cyan-400" />

                <span className="font-semibold">
                  {item.name}
                </span>

              </div>

            </div>

          ))}

        </div>

      </section>

      {/* ================= PRICING ================= */}

      <section className="
        px-6
        md:px-16
        py-24
      ">

        <div className="text-center mb-20">

          <h2 className="
            text-4xl
            font-black
            mb-6
          ">
            Pricing Plans
          </h2>

        </div>

        <div className="
          grid
          lg:grid-cols-3
          gap-8
        ">

          {plans.map((plan, index) => (

            <div
              key={index}
              className="
                bg-white/10
                border
                border-white/10
                rounded-3xl
                p-10
                backdrop-blur-lg
              "
            >

              <h3 className="
                text-2xl
                font-bold
                mb-4
              ">
                {plan.name}
              </h3>

              <h1 className="
                text-5xl
                font-black
                mb-8
                text-cyan-400
              ">
                {plan.price}
              </h1>

              <div className="
                flex
                flex-col
                gap-4
                mb-10
              ">

                {plan.features.map((feature, i) => (

                  <div
                    key={i}
                    className="
                      flex
                      items-center
                      gap-3
                    "
                  >

                    <CheckCircle2
                      className="
                        text-cyan-400
                      "
                      size={18}
                    />

                    <span>{feature}</span>

                  </div>

                ))}

              </div>

              <button className="
                w-full
                bg-cyan-500
                hover:bg-cyan-400
                text-black
                py-4
                rounded-2xl
                font-bold
                transition
              ">
                Choose Plan
              </button>

            </div>

          ))}

        </div>

      </section>

      {/* ================= CTA ================= */}

      <section className="
        px-6
        md:px-16
        py-24
      ">

        <div className="
          bg-gradient-to-r
          from-cyan-500/20
          to-purple-500/20
          border
          border-white/10
          rounded-[40px]
          p-16
          text-center
        ">

          <h2 className="
            text-5xl
            font-black
            mb-6
          ">
            Start Learning Smarter Today 🚀
          </h2>

          <p className="
            text-slate-300
            text-lg
            mb-10
          ">
            Join thousands of students using AI to
            improve learning and career growth.
          </p>

          <button className="
            bg-cyan-500
            hover:bg-cyan-400
            text-black
            px-10
            py-5
            rounded-2xl
            font-bold
            text-xl
            transition
          ">
            Sign Up Free
          </button>

        </div>

      </section>

      {/* ================= FOOTER ================= */}

      <footer className="
        border-t
        border-white/10
        px-6
        md:px-16
        py-10
        text-center
        text-slate-400
      ">

        <h3 className="
          text-2xl
          font-bold
          mb-4
          text-white
        ">
          VidyaMitra AI 🚀
        </h3>

        <p>
          AI-powered education platform for the future.
        </p>

      </footer>

    </div>

  );
}