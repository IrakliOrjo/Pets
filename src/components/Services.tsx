type Service = {
  icon: string;
  iconBg: string;
  iconColor: string;
  title: string;
  body: string;
  footerIcon: string;
  footerText: string;
  footerColor: string;
};

const services: Service[] = [
  {
    icon: "groups",
    iconBg: "bg-sunny/20",
    iconColor: "text-terracotta",
    title: "Small Group Socials",
    body: "Max 3 dogs per walker. We focus on neighborhood socialization and positive play in local secret spots.",
    footerIcon: "restaurant",
    footerText: "Includes local organic treats",
    footerColor: "text-terracotta",
  },
  {
    icon: "explore",
    iconBg: "bg-sage/20",
    iconColor: "text-sage",
    title: "Neighborhood Experts",
    body: "We know every sniff-worthy corner and the quietest trails. Personalized routes based on your dog's vibe.",
    footerIcon: "location_on",
    footerText: "Hyper-local focus",
    footerColor: "text-sage",
  },
  {
    icon: "cookie",
    iconBg: "bg-terracotta/20",
    iconColor: "text-terracotta",
    title: "Hand-Crafted Treats",
    body: "Small-batch, human-grade treats made right here in the neighborhood. Sweet potato and oat favorites!",
    footerIcon: "health_and_safety",
    footerText: "100% Organic ingredients",
    footerColor: "text-sunny-dark",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-sage/5 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4 max-w-3xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-bark">
            Small Groups, Big Hearts
          </h2>
          <p className="text-lg text-bark/70 font-medium">
            We believe in neighborhood expertise and focused care. No
            mass-walking, just real connections in the local parks we know and
            love.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {services.map((service) => (
            <div
              key={service.title}
              className="bg-cream rounded-[2.5rem] p-10 border border-sage/10 shadow-sm hover:shadow-xl transition-all group"
            >
              <div
                className={`w-14 h-14 rounded-2xl ${service.iconBg} flex items-center justify-center ${service.iconColor} mb-8 group-hover:scale-110 transition-transform`}
              >
                <span
                  className="material-symbols-outlined text-3xl"
                  style={{ fontVariationSettings: "'FILL' 1" }}
                >
                  {service.icon}
                </span>
              </div>
              <h3 className="text-2xl font-bold text-bark mb-4">
                {service.title}
              </h3>
              <p className="text-bark/70 font-medium leading-relaxed mb-6">
                {service.body}
              </p>
              <div
                className={`${service.footerColor} font-bold flex items-center gap-2`}
              >
                <span className="material-symbols-outlined">
                  {service.footerIcon}
                </span>
                {service.footerText}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
