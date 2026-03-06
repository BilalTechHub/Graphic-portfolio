import Projects from "./Projects";
import card1 from "../../assets/images/portfolio-images/graphic.png.jpg";
import card2 from "../../assets/images/portfolio-images/logo.jpg";
import card3 from "../../assets/images/portfolio-images/ecommerce.jpg";
import card4 from "../../assets/images/portfolio-images/flyer.jpg";
import card5 from "../../assets/images/portfolio-images/poster1.jpg";
import card6 from "../../assets/images/portfolio-images/instagram post.jpg";

const projectData = [
  {
    id: 1,
    image: card1,
    category: "GRAPHIC DESIGN",
    title: "Graphic Design Services",
    description:
      "I focus on crafting smooth, responsive interfaces that balance aesthetic appeal with practical functionality.",
    link: "#!",
  },
  {
    id: 2,
    image: card2,
    category: "GRAPHIC Design",
    title: "Signature Logo Design",
    description:
      "Timeless, versatile, and uniquely yours — I design logos that reflect your brand’s personality and create a strong foundation for your visual identity..",
    link: "#!",
  },
  {
    id: 3,
    image: card3,
    category: "GRAPHIC Design",
    title: "Professional Ecommerce Visuals",
    description:
      "From Amazon to Shopify, I design polished, engaging product visuals that strengthen your brand and elevate your online presence..",
    link: "#!",
  },
  {
    id: 4,
    image: card4,
    category: "GRAPHIC DESIGN",
    title: "Eye-Catching Flyer Designs",
    description:
      "I create bold, visually striking flyers that capture attention instantly and deliver your message clearly and effectively.",
    link: "#!",
  },
  {
    id: 5,
    image: card5,
    category: "GRAPHIC DESIGN",
    title: "Impactful Poster Designs",
    description:
      "Visually powerful posters crafted to capture attention, communicate your message clearly, and leave a lasting impression..",
    link: "#!",
  },
  {
    id: 6,
    image: card6,
    category: "GRAPHIC DESIGN",
    title: "Eye-Catching Instagram Post",
    description:
      "Enhanced user experience by streamlining workflows and optimizing interface Post Design and so on.",
    link: "#!",
  },
];

const Portfolio = () => {
  return (
    <div
      className="content mt-10 md:mt-15 xl:mt-25 mb-10 md:mb-25 max-xxl:p-2"
      id="portfolio"
    >
      <div className="xl:mb-17.5 mb-5">
        <div className="max-sm:px-2 text-center mx-auto max-w-144.25">
          <p className="section-title ">Portfolio</p>
          <p className="font-normal text-[18px] max-sm:text-[14px] pt-6 text-gray-400">
            Here's a selection of my recent work, showcasing my skills in
            creating user-centric and visually appealing interfaces.
          </p>
        </div>
      </div>
      <div className="mx-auto flex justify-center">
        <div className="grid xl:grid-cols-3 md:grid-cols-2 gap-6">
          {projectData.map((data, index) => (
            <Projects data={data} key={index} />
          ))}
        </div>
      </div>
      <div className="text-center">
        <a
          href="#!"
          className="btn btn-primary py-3 px-6 mt-12.5 text-center text-[16px] font-semibold"
        >
          More Project
        </a>
      </div>
    </div>
  );
};

export default Portfolio;
