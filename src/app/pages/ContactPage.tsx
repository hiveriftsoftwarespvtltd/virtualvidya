import { motion } from "motion/react";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  Sparkles,
  Globe,
  Users,
  Award,
  HeadphonesIcon,
  Shield,
  GraduationCap,
  MessageCircle,
  School,
} from "lucide-react";
import { courses as staticCourses, colleges as staticColleges } from "../data/colleges";
import { useState, useEffect } from "react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import Swal from "sweetalert2";
import { API_ENDPOINTS } from "../config/api";

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
    interestedColleges: "",
    otherCollege: "",
    message: "",
  });

  const [errors, setErrors] = useState({
    email: "",
    phone: "",
  });
  const [courseList, setCourseList] = useState<any[]>([]);
  const [collegeList, setCollegeList] = useState<any[]>([]);

  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePhone = (phone: string): boolean => {
    return /^\d{10}$/.test(phone);
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, ""); // Remove non-numeric characters
    if (value.length <= 10) {
      setFormData({ ...formData, phone: value });
      if (value.length > 0 && value.length !== 10) {
        setErrors({
          ...errors,
          phone: "Phone number must be exactly 10 digits",
        });
      } else {
        setErrors({ ...errors, phone: "" });
      }
    }
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setFormData({ ...formData, email: value });
    if (value && !validateEmail(value)) {
      setErrors({ ...errors, email: "Please enter a valid email address" });
    } else {
      setErrors({ ...errors, email: "" });
    }
  };

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  // Validation
  const newErrors = {
    email:
      formData.email && !validateEmail(formData.email)
        ? "Please enter a valid email address"
        : "",
    phone: !validatePhone(formData.phone)
      ? "Phone number must be exactly 10 digits"
      : "",
  };

  setErrors(newErrors);

  if (newErrors.email || newErrors.phone) return;

  // Extra validation for "Other College"
  if (
    formData.interestedColleges === "other" &&
    !formData.otherCollege
  ) {
    Swal.fire({
      icon: "warning",
      title: "Missing Information",
      text: "Please enter the college name",
    });
    return;
  }

  // Show loading state
  Swal.fire({
    title: "Submitting...",
    text: "Please wait while we send your enquiry",
    allowOutsideClick: false,
    didOpen: () => {
      Swal.showLoading();
    },
  });

  try {
    const response = await fetch(
      API_ENDPOINTS.COUNSELING_FORM,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullName: formData.name,
          email: formData.email,
          phoneNumber: formData.phone,
          interestedCourse: formData.course,
          interestedColleges:
            formData.interestedColleges === "other"
              ? formData.otherCollege
              : formData.interestedColleges,
          message: formData.message,
        }),
      }
    );

    const contentType = response.headers.get("content-type");
    let result;
    
    if (contentType && contentType.includes("application/json")) {
      result = await response.json();
    } else {
      const text = await response.text();
      console.error("Non-JSON response received:", text);
      throw new Error("Invalid server response format");
    }

    if (result.success || response.ok) {
      Swal.fire({
        icon: "success",
        title: "Success!",
        text: "Enquiry submitted successfully!",
        timer: 3000,
        showConfirmButton: false,
      });

      // Reset form
      setFormData({
        name: "",
        email: "",
        phone: "",
        course: "",
        interestedColleges: "",
        otherCollege: "",
        message: "",
      });

      setErrors({
        email: "",
        phone: "",
      });
    } else {
      Swal.fire({
        icon: "error",
        title: "Submission Failed",
        text: result.message || "Something went wrong. Please try again.",
      });
    }
  } catch (error) {
    console.error("API Error:", error);
    Swal.fire({
      icon: "error",
      title: "Server Error",
      text: "Could not connect to the server. Please try again later.",
    });
  }
};
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5 },
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const contactInfo = [
    {
      icon: <Phone className="h-6 w-6" />,
      label: "Phone",
      value: "+91 81265 35439",
      href: "tel:8126535439",
      color: "from-blue-500 to-blue-600",
    },
    {
      icon: <Mail className="h-6 w-6" />,
      label: "Email",
      value: "virtualvidya4@gmail.com",
      href: "mailto:virtualvidya4@gmail.com",
      color: "from-orange-500 to-orange-600",
    },
    {
      icon: <MapPin className="h-6 w-6" />,
      label: "Address",
      value: "Paltan Bazar, Dehradun, Uttarakhand 248001",
      href: null,
      color: "from-blue-500 to-blue-600",
    },
    {
      icon: <Clock className="h-6 w-6" />,
      label: "Working Hours",
      value: "Mon-Sat: 9AM-7PM | Sun: 10AM-5PM",
      href: null,
      color: "from-orange-500 to-orange-600",
    },
  ];

  const features = [
    {
      icon: <CheckCircle2 className="h-5 w-5" />,
      text: "Free expert counseling",
    },
    {
      icon: <Globe className="h-5 w-5" />,
      text: "Compare 25+ top universities",
    },
    { icon: <Award className="h-5 w-5" />, text: "Unbiased recommendations" },
    {
      icon: <HeadphonesIcon className="h-5 w-5" />,
      text: "Complete admission support",
    },
    { icon: <Users className="h-5 w-5" />, text: "Post-enrollment guidance" },
    {
      icon: <Sparkles className="h-5 w-5" />,
      text: "500+ successful placements",
    },
  ];

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Colleges API
        const collegeRes = await fetch(
          "https://virtualvidya.in/api/v1/universities.php",
        );
        const collegeData = await collegeRes.json();

        if (collegeData.status && collegeData.data) {
          setCollegeList(collegeData.data);
        } else {
          setCollegeList(staticColleges);
        }

        // Courses API
        const courseRes = await fetch(
          "https://virtualvidya.in/api/v1/courses.php",
        );
        const courseData = await courseRes.json();

        if (courseData.status && courseData.data) {
          setCourseList(courseData.data);
        } else {
          setCourseList(staticCourses);
        }
      } catch (error) {
        console.error("API Error:", error);
        // Fallback to static data on error
        setCollegeList(staticColleges);
        setCourseList(staticCourses);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50/30 to-orange-50/30">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-[#2B5BA6] via-[#3A6FB8] to-[#FF7B35] text-white py-20 md:py-24 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-64 h-64 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#FF7B35] rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6"
            >
              <Sparkles className="h-4 w-4 text-[#FF7B35]" />
              <span className="text-sm font-medium">
                Get Expert Guidance Today
              </span>
            </motion.div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Let's Start Your Journey
            </h1>

            <p className="text-lg md:text-xl text-blue-100 leading-relaxed">
              Our expert counselors are here to guide you in choosing the
              perfect online college and course. Fill out the form and we'll get
              back to you within 24 hours.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contact Form - 2 Columns */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-2"
            >
              <Card className="shadow-2xl border-0 overflow-hidden backdrop-blur-sm bg-white/95 relative">
                {/* Decorative Background Elements */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-[#FF7B35]/10 to-[#2B5BA6]/10 rounded-full blur-3xl -z-0"></div>
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-[#2B5BA6]/10 to-[#FF7B35]/10 rounded-full blur-3xl -z-0"></div>

                {/* Header Section - Enhanced */}
                <div className="relative bg-gradient-to-br from-[#2B5BA6] via-[#3A6FB8] to-[#2B5BA6] p-8 text-white overflow-hidden">
                  {/* Animated Background Orbs */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-[#FF7B35] rounded-full opacity-20 blur-2xl animate-pulse"></div>
                  <div className="absolute bottom-0 left-0 w-40 h-40 bg-white rounded-full opacity-10 blur-3xl"></div>

                  <div className="relative z-10">
                    <motion.div
                      className="flex items-start gap-4 mb-4"
                      initial={{ scale: 0.9 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", duration: 0.5 }}
                    >
                      <div className="w-14 h-14 bg-gradient-to-br from-[#FF7B35] to-[#E66520] backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-lg flex-shrink-0">
                        <Send className="h-7 w-7" />
                      </div>
                      <div>
                        <h2 className="text-3xl md:text-4xl font-bold mb-2">
                          Get Free Counseling
                        </h2>
                        <p className="text-base text-blue-100 flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-[#FF7B35]" />
                          Expert guidance • No hidden charges • Quick response
                        </p>
                      </div>
                    </motion.div>

                    {/* Trust Indicators */}
                    <div className="flex flex-wrap gap-3 mt-6">
                      {[
                        {
                          icon: <Users className="h-4 w-4" />,
                          text: "500+ Students Helped",
                        },
                        {
                          icon: <Clock className="h-4 w-4" />,
                          text: "24 Hour Response",
                        },
                        {
                          icon: <Shield className="h-4 w-4" />,
                          text: "100% Free Service",
                        },
                      ].map((item, idx) => (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.1 * idx }}
                          className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-3 py-1.5 rounded-full text-sm"
                        >
                          {item.icon}
                          <span>{item.text}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>

                <CardContent className="p-8 md:p-10 relative z-10">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Name & Email Row */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="group"
                      >
                        <Label
                          htmlFor="name"
                          className="text-gray-700 font-semibold text-sm mb-2 flex items-center gap-2"
                        >
                          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#2B5BA6]/10 to-[#2B5BA6]/5 flex items-center justify-center group-focus-within:from-[#2B5BA6]/20 group-focus-within:to-[#2B5BA6]/10 transition-all">
                            <Users className="h-4 w-4 text-[#2B5BA6]" />
                          </div>
                          Full Name <span className="text-[#FF7B35]">*</span>
                        </Label>
                        <Input
                          id="name"
                          value={formData.name}
                          onChange={(e) =>
                            setFormData({ ...formData, name: e.target.value })
                          }
                          required
                          placeholder="Enter your full name"
                          className="mt-2 h-12 border-2 border-gray-200 focus:border-[#2B5BA6] focus:ring-2 focus:ring-[#2B5BA6]/20 rounded-xl transition-all hover:border-gray-300"
                        />
                      </motion.div>

                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="group"
                      >
                        <Label
                          htmlFor="email"
                          className="text-gray-700 font-semibold text-sm mb-2 flex items-center gap-2"
                        >
                          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#FF7B35]/10 to-[#FF7B35]/5 flex items-center justify-center group-focus-within:from-[#FF7B35]/20 group-focus-within:to-[#FF7B35]/10 transition-all">
                            <Mail className="h-4 w-4 text-[#FF7B35]" />
                          </div>
                          Email Address{" "}
                          <span className="text-[#FF7B35]">*</span>
                        </Label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={handleEmailChange}
                          required
                          placeholder="your.email@example.com"
                          className="mt-2 h-12 border-2 border-gray-200 focus:border-[#FF7B35] focus:ring-2 focus:ring-[#FF7B35]/20 rounded-xl transition-all hover:border-gray-300"
                        />
                        {errors.email && (
                          <p className="text-red-500 text-xs mt-1">
                            {errors.email}
                          </p>
                        )}
                      </motion.div>
                    </div>

                    {/* Phone & Course Row */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="group"
                      >
                        <Label
                          htmlFor="phone"
                          className="text-gray-700 font-semibold text-sm mb-2 flex items-center gap-2"
                        >
                          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#2B5BA6]/10 to-[#2B5BA6]/5 flex items-center justify-center group-focus-within:from-[#2B5BA6]/20 group-focus-within:to-[#2B5BA6]/10 transition-all">
                            <Phone className="h-4 w-4 text-[#2B5BA6]" />
                          </div>
                          Phone Number <span className="text-[#FF7B35]">*</span>
                        </Label>
                        <Input
                          id="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handlePhoneChange}
                          required
                          placeholder="+91 XXXXX XXXXX"
                          className="mt-2 h-12 border-2 border-gray-200 focus:border-[#2B5BA6] focus:ring-2 focus:ring-[#2B5BA6]/20 rounded-xl transition-all hover:border-gray-300"
                        />
                        {errors.phone && (
                          <p className="text-red-500 text-xs mt-1">
                            {errors.phone}
                          </p>
                        )}
                      </motion.div>

                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="group"
                      >
                        <Label
                          htmlFor="course"
                          className="text-gray-700 font-semibold text-sm mb-2 flex items-center gap-2"
                        >
                          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#FF7B35]/10 to-[#FF7B35]/5 flex items-center justify-center group-focus-within:from-[#FF7B35]/20 group-focus-within:to-[#FF7B35]/10 transition-all">
                            <GraduationCap className="h-4 w-4 text-[#FF7B35]" />
                          </div>
                          Interested Course{" "}
                          <span className="text-[#FF7B35]">*</span>
                        </Label>
                        <Select
                          value={formData.course}
                          onValueChange={(value) =>
                            setFormData({ ...formData, course: value })
                          }
                          required
                        >
                          <SelectTrigger
                            id="course"
                            className="mt-2 h-12 border-2 border-gray-200 focus:border-[#FF7B35] focus:ring-2 focus:ring-[#FF7B35]/20 rounded-xl transition-all hover:border-gray-300"
                          >
                            <SelectValue placeholder="Select a course" />
                          </SelectTrigger>
                          <SelectContent>
                            {courseList.map((course, index) => (
                              <SelectItem key={index} value={course.name}>
                                {course.name}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </motion.div>
                    </div>

                    {/* Interested Colleges Field */}
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 }}
                      className="group"
                    >
                      <Label
                        htmlFor="interestedColleges"
                        className="text-gray-700 font-semibold text-sm mb-2 flex items-center gap-2"
                      >
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#2B5BA6]/10 to-[#2B5BA6]/5 flex items-center justify-center group-focus-within:from-[#2B5BA6]/20 group-focus-within:to-[#2B5BA6]/10 transition-all">
                          <School className="h-4 w-4 text-[#2B5BA6]" />
                        </div>
                        Interested Colleges{" "}
                        <span className="text-gray-400 text-xs font-normal ml-1">
                          (Optional)
                        </span>
                      </Label>
                      <Select
                        value={formData.interestedColleges}
                        onValueChange={(value) =>
                          setFormData({
                            ...formData,
                            interestedColleges: value,
                            otherCollege:
                              value === "other" ? formData.otherCollege : "",
                          })
                        }
                      >
                        <SelectTrigger
                          id="interestedColleges"
                          className="mt-2 h-12 border-2 border-gray-200 focus:border-[#2B5BA6] focus:ring-2 focus:ring-[#2B5BA6]/20 rounded-xl transition-all hover:border-gray-300"
                        >
                          <SelectValue placeholder="Select a college" />
                        </SelectTrigger>
                        <SelectContent>
                          {collegeList.map((college) => (
                            <SelectItem
                              key={college.id}
                              value={String(college.id)}
                            >
                              {college.name}
                            </SelectItem>
                          ))}

                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </motion.div>

                    {/* Other College Field - Conditional */}
                    {formData.interestedColleges === "other" && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                        className="group"
                      >
                        <Label
                          htmlFor="otherCollege"
                          className="text-gray-700 font-semibold text-sm mb-2 flex items-center gap-2"
                        >
                          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#2B5BA6]/10 to-[#2B5BA6]/5 flex items-center justify-center group-focus-within:from-[#2B5BA6]/20 group-focus-within:to-[#2B5BA6]/10 transition-all">
                            <School className="h-4 w-4 text-[#2B5BA6]" />
                          </div>
                          Enter College Name{" "}
                          <span className="text-gray-400 text-xs font-normal ml-1">
                            (Required)
                          </span>
                        </Label>
                        <Input
                          id="otherCollege"
                          name="otherCollege"
                          value={formData.otherCollege}
                          onChange={(e) =>
                            setFormData({
                              ...formData,
                              otherCollege: e.target.value,
                            })
                          }
                          placeholder="Enter the name of the college..."
                          className="mt-2 h-12 border-2 border-gray-200 focus:border-[#2B5BA6] focus:ring-2 focus:ring-[#2B5BA6]/20 rounded-xl transition-all hover:border-gray-300"
                        />
                      </motion.div>
                    )}

                    {/* Message Field */}
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 }}
                      className="group"
                    >
                      <Label
                        htmlFor="message"
                        className="text-gray-700 font-semibold text-sm mb-2 flex items-center gap-2"
                      >
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#2B5BA6]/10 to-[#2B5BA6]/5 flex items-center justify-center group-focus-within:from-[#2B5BA6]/20 group-focus-within:to-[#2B5BA6]/10 transition-all">
                          <Send className="h-4 w-4 text-[#2B5BA6]" />
                        </div>
                        Your Message{" "}
                        <span className="text-gray-400 text-xs font-normal ml-1">
                          (Optional)
                        </span>
                      </Label>
                      <Textarea
                        id="message"
                        value={formData.message}
                        onChange={(e) =>
                          setFormData({ ...formData, message: e.target.value })
                        }
                        placeholder="Tell us about your educational goals and any specific questions you have..."
                        rows={6}
                        className="mt-2 border-2 border-gray-200 focus:border-[#2B5BA6] focus:ring-2 focus:ring-[#2B5BA6]/20 rounded-xl resize-none transition-all hover:border-gray-300"
                      />
                    </motion.div>

                    {/* Submit Button - Enhanced */}
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.6 }}
                      className="flex flex-col sm:flex-row items-center gap-4 pt-4"
                    >
                      <Button
                        type="submit"
                        className="w-full sm:w-auto bg-gradient-to-r from-[#FF7B35] to-[#E66520] hover:from-[#E66520] hover:to-[#D55310] text-white px-10 py-6 text-base font-bold shadow-xl hover:shadow-2xl hover:shadow-[#FF7B35]/30 transition-all hover:scale-105 rounded-xl group"
                      >
                        <Send className="h-5 w-5 mr-2 group-hover:rotate-12 transition-transform" />
                        Submit Request
                      </Button>

                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <CheckCircle2 className="h-5 w-5 text-green-500" />
                        <span>
                          Our team will contact you within{" "}
                          <strong className="text-[#2B5BA6]">24 hours</strong>
                        </span>
                      </div>
                    </motion.div>

                    {/* Security Notice */}
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.7 }}
                      className="flex items-start gap-3 p-4 bg-gradient-to-r from-blue-50 to-orange-50 border border-blue-100 rounded-xl mt-6"
                    >
                      <Shield className="h-5 w-5 text-[#2B5BA6] flex-shrink-0 mt-0.5" />
                      <div className="text-xs text-gray-600">
                        <strong className="text-[#2B5BA6] font-semibold">
                          Your privacy matters:
                        </strong>{" "}
                        We never share your information with third parties. All
                        data is securely encrypted and used only for admission
                        counseling purposes.
                      </div>
                    </motion.div>
                  </form>
                </CardContent>
              </Card>
            </motion.div>

            {/* Sidebar - 1 Column */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-6 lg:sticky lg:top-6 lg:self-start"
            >
              {/* Contact Information Cards */}
              <Card className="shadow-xl border-0 overflow-hidden">
                <div className="bg-gradient-to-r from-[#2B5BA6] to-[#3A6FB8] p-4 text-white">
                  <h3 className="font-bold text-lg">Contact Information</h3>
                </div>
                <CardContent className="p-5">
                  <div className="space-y-3">
                    {contactInfo.map((info, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 * index }}
                        className="flex items-start gap-3 p-3 rounded-xl hover:bg-gray-50 transition-all"
                      >
                        <div
                          className={`w-10 h-10 rounded-xl bg-gradient-to-br ${info.color} flex items-center justify-center text-white flex-shrink-0 shadow-md`}
                        >
                          {info.icon}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">
                            {info.label}
                          </p>
                          {info.href ? (
                            <a
                              href={info.href}
                              className="font-semibold text-sm text-gray-900 hover:text-[#FF7B35] transition-colors break-words"
                            >
                              {info.value}
                            </a>
                          ) : (
                            <p className="font-semibold text-sm text-gray-900 break-words leading-snug">
                              {info.value}
                            </p>
                          )}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Why Choose Us */}
              <Card className="shadow-xl border-0 bg-gradient-to-br from-[#2B5BA6] via-[#3A6FB8] to-[#2B5BA6] text-white overflow-hidden relative">
                {/* Decorative Element */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>

                <CardContent className="p-5 relative z-10">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-10 h-10 bg-[#FF7B35]/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                      <Award className="h-5 w-5 text-[#FF7B35]" />
                    </div>
                    <h3 className="font-bold text-base">Why Choose Us?</h3>
                  </div>
                  <div className="space-y-2.5 w-full">
                    {features.map((feature, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.1 * index }}
                        className="flex items-center gap-2.5 text-sm bg-white/10 backdrop-blur-sm p-2.5 rounded-lg hover:bg-white/20 transition-all w-full"
                      >
                        <div className="text-[#FF7B35] flex-shrink-0">
                          {feature.icon}
                        </div>
                        <span className="font-medium leading-tight">
                          {feature.text}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map Section - Centered Full Width */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-8"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Visit Our Office
            </h2>
            <p className="text-lg text-gray-600">
              We're located in Dehradun, Uttarakhand. Drop by for a personal
              consultation!
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="max-w-5xl mx-auto"
          >
            <Card className="shadow-2xl border-0 overflow-hidden">
              <CardContent className="p-0">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3443.8982574288254!2d78.02878231508236!3d30.31702908179909!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39092931c1a63e95%3A0x4310e5ccbf2e607!2sPaltan%20Bazaar%2C%20Dehradun%2C%20Uttarakhand!5e0!3m2!1sen!2sin!4v1621234567890!5m2!1sen!2sin"
                  width="100%"
                  height="450"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  title="Virtual Vidya Location"
                  className="w-full"
                />
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-16 bg-gradient-to-r from-[#2B5BA6] to-[#3A6FB8] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-[#FF7B35] rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white"
          >
            {[
              { value: "500+", label: "Students Guided" },
              { value: "20+", label: "Partner Colleges" },
              { value: "98%", label: "Success Rate" },
              { value: "24/7", label: "Support Available" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * index }}
                className="p-6 bg-white/10 backdrop-blur-sm rounded-2xl hover:bg-white/20 transition-all"
              >
                <div className="text-4xl md:text-5xl font-bold mb-2 text-[#FF7B35]">
                  {stat.value}
                </div>
                <div className="text-sm md:text-base text-blue-100">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
