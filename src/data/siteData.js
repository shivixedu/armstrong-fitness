// Central data file: edit everything here. Images are TEMPORARY stock photos (Unsplash), not the real gym.
export const biz = {
  name: "Armstrong Fitness Gym", hindi: "आर्मस्ट्रांग फिटनेस जिम",
  phone: "+91 9310194183", tel: "tel:+919310194183", wa: "919310194183",
  address: "No. 2, Dadri Main Road, Tilapta Village, Greater Noida, Uttar Pradesh 201311, India",
  hours: "Closes at 10 PM. Other timings to be confirmed with the owner.",
  rating: 4.5, reviews: 23,
};
export const waLink = (msg) => `https://wa.me/${biz.wa}?text=${encodeURIComponent(msg)}`;
export const directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(biz.name + ", " + biz.address)}`;
export const mapEmbed = `https://www.google.com/maps?q=${encodeURIComponent(biz.name + ", " + biz.address)}&output=embed`;
export const reviewsLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(biz.name + " Greater Noida")}`;
const u = (id, w = 1000) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;
export const images = {
  hero: u("photo-1534438327276-14e5300c3a48", 1920), about: u("photo-1571019613454-1cb2f99b2d8b", 1000),
  about2: u("photo-1540497077202-7c8a3999166f", 800), cta: u("photo-1517836357463-d25dfeac3438", 1920),
};
export const nav = [["home","Home"],["about","About"],["facilities","Facilities"],["trainers","Trainers"],["membership","Membership"],["gallery","Gallery"],["reviews","Reviews"],["contact","Contact"]];
export const facilities = [
  { t: "Strength Training", d: "Racks, benches and free weights for heavy compound work.", img: u("photo-1581009146145-b5ef050c2e1e") },
  { t: "Weight Training", d: "Dumbbells and plates for every level.", img: u("photo-1583454110551-21f2fa2afe61") },
  { t: "Cardio Equipment", d: "Treadmills and cardio machines to build stamina.", img: u("photo-1576678927484-cc907957088c") },
  { t: "Fitness Training", d: "Functional and conditioning workouts.", img: u("photo-1518611012118-696072aa579a") },
  { t: "Workout Space", d: "Open floor for stretching, core and mobility.", img: u("photo-1593079831268-3381b0db4a77") },
  { t: "Personal Training", d: "One-to-one coaching plans.", img: u("photo-1549060279-7e168fcee0c2") },
];
export const trainers = [
  { name: "Trainer Name", exp: "Experience: X years", spec: "Strength & Conditioning", img: u("photo-1567013127542-490d757e51fc", 800) },
  { name: "Trainer Name", exp: "Experience: X years", spec: "Weight Loss & Cardio", img: u("photo-1594381898411-846e7d193883", 800) },
  { name: "Trainer Name", exp: "Experience: X years", spec: "Personal Training", img: u("photo-1605296867304-46d5465a13f1", 800) },
];
export const plans = [
  { name: "Monthly Plan", duration: "1 Month", price: 999, perks: ["Full gym access", "Cardio and weights", "Free fitness guidance"] },
  { name: "Quarterly Plan", duration: "3 Months", price: 2499, best: true, perks: ["Full gym access", "Diet basics guidance", "Progress check-ins", "Best for beginners"] },
  { name: "Half-Yearly Plan", duration: "6 Months", price: 4499, perks: ["Full gym access", "Workout plan", "Progress check-ins"] },
  { name: "Yearly Plan", duration: "12 Months", price: 7999, perks: ["Full gym access", "Workout plan", "Lowest cost per month"] },
];
export const gallery = [
  ["photo-1534438327276-14e5300c3a48", "Barbells and weight plates"], ["photo-1517836357463-d25dfeac3438", "Lifting in the gym"],
  ["photo-1571019613454-1cb2f99b2d8b", "Workout session"], ["photo-1570829460005-c840387bb1ca", "Gym equipment"],
  ["photo-1605296867304-46d5465a13f1", "Training floor"], ["photo-1526506118085-60ce8714f8c5", "Cardio area"],
].map(([id, alt]) => ({ src: u(id, 1200), alt }));
