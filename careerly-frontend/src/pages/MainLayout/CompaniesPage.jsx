
import { motion } from "framer-motion";




// Updated company logos
const companies = [
  { name: "Google", logo: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg" },
  { name: "Microsoft", logo: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg" },
  { name: "Apple", logo: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg" },
  { name: "Amazon", logo: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg" },
  { name: "Facebook", logo: "https://upload.wikimedia.org/wikipedia/commons/0/05/Facebook_Logo_%282019%29.png" },
  { name: "Netflix", logo: "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg" },
  { name: "Tesla", logo: "https://upload.wikimedia.org/wikipedia/commons/b/bd/Tesla_Motors.svg" },
  { name: "Spotify", logo: "https://upload.wikimedia.org/wikipedia/commons/1/19/Spotify_logo_without_text.svg" },
  { name: "Slack", logo: "https://upload.wikimedia.org/wikipedia/commons/7/76/Slack_Icon.png" },
  { name: "Airbnb", logo: "https://upload.wikimedia.org/wikipedia/commons/6/69/Airbnb_Logo_Bélo.svg" },
   { name: "Samsung", logo: "https://upload.wikimedia.org/wikipedia/commons/2/24/Samsung_Logo.svg" },    
  { name: "Twitter", logo: "https://logos-world.net/wp-content/uploads/2020/04/Twitter-Logo.png" },
];


const CompaniesPage = () => {
  return (
    <div
      className="min-h-screen p-8 pt-28"
      style={{ backgroundColor: "var(--color-role-surface)", color: "var(--color-role-text)" }}
    >
      <h1 className="text-4xl font-bold text-center mb-12">
        Companies We Hire From
      </h1>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {companies.map((company, index) => (
          <motion.div
            key={company.name}
            className="flex flex-col items-center p-6 rounded-xl shadow-md cursor-pointer"
            style={{
              backgroundColor: "var(--color-role-surface)",
              border: `2px solid var(--color-role-primary)`,
              color: "var(--color-role-text)",
            }}
            whileHover={{
              scale: 1.05,
              backgroundColor: "var(--color-role-hover)",
              boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
            }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
          >
            <img
              src={company.logo}
              alt={company.name}
              className="w-32 h-32 object-contain mb-4 transition-transform duration-300 p-2 bg-white rounded-md"
            />
            <h2 className="text-xl font-semibold">{company.name}</h2>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default CompaniesPage;
