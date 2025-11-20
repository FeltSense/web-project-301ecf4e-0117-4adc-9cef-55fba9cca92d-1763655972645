import Image from 'next/image';
import { Shirt, Sparkles, Crown, GalleryVertical, UserCog } from 'lucide-react';

const services = [
  {
    title: "Seasonal Collection Showcase",
    description: "Discover our latest fashion lines, curated for the upcoming season with cutting-edge trends and timeless elegance.",
    image: "https://images.unsplash.com/photo-1596752765377-508930438a22?q=80&w=1964&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    icon: Sparkles,
    gridClass: "md:col-span-2 md:row-span-2 lg:col-span-2",
  },
  {
    title: "Product Categories & Filtering",
    description: "Explore an extensive range of women's wear, accessories, shoes, and bags with advanced filtering options.",
    icon: Shirt,
    gridClass: "md:col-span-1",
  },
  {
    title: "Featured Designer Collections",
    description: "Step into the world of exclusive designer collaborations and limited-edition pieces from renowned fashion creators.",
    image: "https://images.unsplash.com/photo-1574345244565-d602324f67c3?q=80&w=1964&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    icon: Crown,
    gridClass: "md:col-span-1 lg:col-span-1",
  },
  {
    title: "Lookbook Gallery & Styling Tips",
    description: "Browse our expertly styled outfits and gain inspiration with professional tips to elevate your personal style.",
    icon: GalleryVertical,
    gridClass: "md:col-span-1",
  },
  {
    title: "Personal Styling Consultations",
    description: "Receive one-on-one expert advice to curate your perfect wardrobe, tailored to your unique taste and occasions.",
    icon: UserCog,
    gridClass: "md:col-span-1",
  },
];

export default function Services() {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-purple-50 to-pink-50 text-gray-800">
      <div className="container mx-auto px-6 max-w-7xl">
        <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-6 text-gray-900 leading-tight">
          Explore Our <span className="text-purple-600">Chic Offerings</span>
        </h2>
        <p className="text-xl text-center mb-16 max-w-3xl mx-auto text-gray-600">
          At Chic Couture Boutique, we blend exquisite fashion with personalized experiences to redefine your style journey.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-fr">
          {services.map((service, index) => (
            <div
              key={index}
              className={`
                relative bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300
                flex flex-col p-6 overflow-hidden transform hover:-translate-y-1
                ${service.gridClass}
                ${service.image ? 'justify-end min-h-[300px]' : 'justify-center items-start'}
              `}
            >
              {service.image && (
                <Image
                  src={service.image}
                  alt={service.title}
                  layout="fill"
                  objectFit="cover"
                  className="absolute inset-0 rounded-xl -z-10"
                />
              )}
              <div className={`relative z-10 ${service.image ? 'p-4 rounded-lg bg-black bg-opacity-40 text-white' : 'text-gray-900'}`}>
                {service.icon && !service.image && (
                  <service.icon className="h-12 w-12 mb-4 text-purple-600" />
                )}
                <h3 className="text-2xl font-bold mb-3 leading-snug">
                  {service.title}
                </h3>
                <p className={`text-base ${service.image ? 'text-gray-200' : 'text-gray-600'}`}>
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
