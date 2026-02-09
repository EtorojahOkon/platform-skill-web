import { Layout, Mic, MousePointer2 } from "lucide-react";

export function Features() {
  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Learning that feels like magic
          </h2>
          <p className="text-lg text-slate-600">
            We replaced the "Pause Video" button with an AI that watches you
            work and intervenes only when you need help.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: <Layout className="w-6 h-6 text-white" />,
              bg: "bg-purple-500",
              title: "Dynamic Curriculum",
              desc: "No two lesson plans are the same. The AI builds your daily path based on yesterday's mistakes.",
            },
            {
              icon: <Mic className="w-6 h-6 text-white" />,
              bg: "bg-blue-500",
              title: "Voice Instructions",
              desc: "Don't read while you work. Listen to the AI guide you through shortcuts and menus.",
            },
            {
              icon: <MousePointer2 className="w-6 h-6 text-white" />,
              bg: "bg-orange-500",
              title: "Live Correction",
              desc: "Clicked the wrong button? The AI highlights the correct one instantly on your screen.",
            },
          ].map((feature, i) => (
            <div
              key={i}
              className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition-shadow border border-slate-100 group"
            >
              <div
                className={`w-14 h-14 rounded-2xl ${feature.bg} flex items-center justify-center shadow-lg mb-6 group-hover:scale-110 transition-transform`}
              >
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
