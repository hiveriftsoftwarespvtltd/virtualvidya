export interface Testimonial {
  id: number;
  name: string;
  course: string;
  image: string;
  rating: number;
  text: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Priya Sharma',
    course: 'MBA from Amity University',
    image: 'https://images.unsplash.com/photo-1637589267610-6c66fc2a086b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBidXNpbmVzc3dvbWFuJTIwcHJvZmVzc2lvbmFsfGVufDF8fHx8MTc3NTQ2MTUzOXww&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 5,
    text: 'Virtual Vidya helped me find the perfect MBA program that fit my budget and schedule. The counselors were incredibly helpful and guided me through the entire admission process. Now I\'m successfully balancing my job and studies!'
  },
  {
    id: 2,
    name: 'Rahul Verma',
    course: 'BCA from Manipal University',
    image: 'https://images.unsplash.com/photo-1641108001784-cdf7d87b353f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBpbmRpYW4lMjBzdHVkZW50JTIwaGVhZHNob3R8ZW58MXx8fHwxNzc1NDc5MzY5fDA&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 5,
    text: 'I was confused about which university to choose for my BCA. Virtual Vidya made it so easy to compare all options. The team was patient with all my questions and helped me make the right decision. Highly recommended!'
  },
  {
    id: 3,
    name: 'Anjali Patel',
    course: 'MA Psychology from IGNOU',
    image: 'https://images.unsplash.com/photo-1682527896954-72a65eea78c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMGluZGlhbiUyMGZlbWFsZSUyMHN0dWRlbnR8ZW58MXx8fHwxNzc1NDc5MzcwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 5,
    text: 'As a working mother, I needed a flexible learning option. Virtual Vidya connected me with the perfect online MA program. The free counseling service is genuinely helpful and they follow up to ensure everything is going well.'
  },
  {
    id: 4,
    name: 'Arjun Singh',
    course: 'MCA from Lovely Professional University',
    image: 'https://images.unsplash.com/photo-1495995424756-6a5a3f9e7543?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBtYWxlJTIwcHJvZmVzc2lvbmFsJTIwZ3JhZHVhdGV8ZW58MXx8fHwxNzc1NDc5MzcwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 5,
    text: 'The best part about Virtual Vidya is their transparency. They showed me honest comparisons between universities, including pros and cons. This helped me make an informed decision about my MCA. Great service!'
  },
  {
    id: 5,
    name: 'Sneha Reddy',
    course: 'BBA from Chandigarh University',
    image: 'https://images.unsplash.com/photo-1637589267610-6c66fc2a086b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBidXNpbmVzc3dvbWFuJTIwcHJvZmVzc2lvbmFsfGVufDF8fHx8MTc3NTQ2MTUzOXww&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 5,
    text: 'I had so many doubts about online education, but the counselors at Virtual Vidya cleared everything. They explained about UGC approval, accreditation, and career prospects in detail. Very satisfied with their service!'
  },
  {
    id: 6,
    name: 'Vikram Malhotra',
    course: 'M.Com from Jain University',
    image: 'https://images.unsplash.com/photo-1648577735298-385ccb9755c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBwcm9mZXNzaW9uYWwlMjBtYW4lMjBzbWlsaW5nfGVufDF8fHx8MTc3NTQ3OTM3MXww&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 5,
    text: 'Virtual Vidya saved me so much time! Instead of researching dozens of universities myself, they provided all the information in one place. The comparison tool is excellent and the counseling is truly free with no hidden charges.'
  },
  {
    id: 7,
    name: 'Pooja Gupta',
    course: 'MBA from DY Patil University',
    image: 'https://images.unsplash.com/photo-1682527896954-72a65eea78c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMGluZGlhbiUyMGZlbWFsZSUyMHN0dWRlbnR8ZW58MXx8fHwxNzc1NDc5MzcwfDA&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 5,
    text: 'The team at Virtual Vidya is very professional and knowledgeable. They helped me understand the fee structure, EMI options, and even guided me through the application form. Excellent support throughout!'
  },
  {
    id: 8,
    name: 'Karan Kapoor',
    course: 'BCA from Sikkim Manipal University',
    image: 'https://images.unsplash.com/photo-1641108001784-cdf7d87b353f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBpbmRpYW4lMjBzdHVkZW50JTIwaGVhZHNob3R8ZW58MXx8fHwxNzc1NDc5MzY5fDA&ixlib=rb-4.1.0&q=80&w=1080',
    rating: 5,
    text: 'I highly recommend Virtual Vidya to anyone looking for online education. They are genuine, helpful, and most importantly, their service is completely free. They truly care about finding the right fit for each student.'
  }
];
