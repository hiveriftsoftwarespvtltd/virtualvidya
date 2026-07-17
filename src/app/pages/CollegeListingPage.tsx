import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router';
import { CollegeCard } from '../components/CollegeCard';
import { Card, CardContent } from '../components/ui/card';
import { Label } from '../components/ui/label';
import { Checkbox } from '../components/ui/checkbox';
import { Slider } from '../components/ui/slider';
import { colleges, courses } from '../data/colleges';
import { Filter } from 'lucide-react';
import { Button } from '../components/ui/button';

export function CollegeListingPage() {
  const [searchParams] = useSearchParams();
  const courseFromUrl = searchParams.get('course');

  const [selectedCourses, setSelectedCourses] = useState<string[]>(
    courseFromUrl && courseFromUrl !== 'all' ? [courseFromUrl] : []
  );
  const [selectedModes, setSelectedModes] = useState<string[]>([]);
  const [feeRange, setFeeRange] = useState([50000, 250000]);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const filteredColleges = useMemo(() => {
    return colleges.filter((college) => {
      // Filter by course
      if (selectedCourses.length > 0) {
        const hasMatchingCourse = selectedCourses.some((selectedCourse) => {
          const course = courses.find((c) => c.id === selectedCourse);
          return course && college.courses.includes(course.name);
        });
        if (!hasMatchingCourse) return false;
      }

      // Filter by mode
      if (selectedModes.length > 0) {
        const hasMatchingMode = selectedModes.some((mode) => college.mode.includes(mode));
        if (!hasMatchingMode) return false;
      }

      // Filter by fee range
      if (college.feeRange.min > feeRange[1] || college.feeRange.max < feeRange[0]) {
        return false;
      }

      return true;
    });
  }, [selectedCourses, selectedModes, feeRange]);

  const handleCourseToggle = (courseId: string) => {
    setSelectedCourses((prev) =>
      prev.includes(courseId) ? prev.filter((c) => c !== courseId) : [...prev, courseId]
    );
  };

  const handleModeToggle = (mode: string) => {
    setSelectedModes((prev) =>
      prev.includes(mode) ? prev.filter((m) => m !== mode) : [...prev, mode]
    );
  };

  const FilterPanel = () => (
    <div className="space-y-6">
      <div>
        <h3 className="font-semibold text-lg mb-4">Course Type</h3>
        <div className="space-y-3">
          {courses.map((course) => (
            <div key={course.id} className="flex items-center space-x-2">
              <Checkbox
                id={course.id}
                checked={selectedCourses.includes(course.id)}
                onCheckedChange={() => handleCourseToggle(course.id)}
              />
              <Label htmlFor={course.id} className="text-sm cursor-pointer">
                {course.name} ({course.fullName})
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* <div>
        <h3 className="font-semibold text-lg mb-4">Mode</h3>
        <div className="space-y-3">
          {['Online', 'Distance'].map((mode) => (
            <div key={mode} className="flex items-center space-x-2">
              <Checkbox
                id={mode}
                checked={selectedModes.includes(mode)}
                onCheckedChange={() => handleModeToggle(mode)}
              />
              <Label htmlFor={mode} className="text-sm cursor-pointer">
                {mode}
              </Label>
            </div>
          ))}
        </div>
      </div> */}

      <div>
        <h3 className="font-semibold text-lg mb-4">Fee Range</h3>
        <div className="space-y-4">
          <Slider
            value={feeRange}
            onValueChange={setFeeRange}
            min={50000}
            max={250000}
            step={10000}
            className="w-full"
          />
          <div className="flex justify-between text-sm text-gray-600">
            <span>₹{feeRange[0].toLocaleString('en-IN')}</span>
            <span>₹{feeRange[1].toLocaleString('en-IN')}</span>
          </div>
        </div>
      </div>

      <Button
        variant="outline"
        className="w-full"
        onClick={() => {
          setSelectedCourses([]);
          setSelectedModes([]);
          setFeeRange([50000, 250000]);
        }}
      >
        Clear All Filters
      </Button>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#2B5BA6] to-[#1E4278] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            Online Colleges in India
          </h1>
          <p className="text-blue-100 text-lg">
            {filteredColleges.length} colleges found
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Mobile Filter Button */}
        <div className="lg:hidden mb-4">
          <Button
            variant="outline"
            className="w-full"
            onClick={() => setShowMobileFilters(!showMobileFilters)}
          >
            <Filter className="h-4 w-4 mr-2" />
            {showMobileFilters ? 'Hide Filters' : 'Show Filters'}
          </Button>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <aside className={`lg:w-64 flex-shrink-0 ${showMobileFilters ? 'block' : 'hidden lg:block'}`}>
            <Card className="sticky top-20">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold">Filters</h2>
                  <Filter className="h-5 w-5 text-gray-600" />
                </div>
                <FilterPanel />
              </CardContent>
            </Card>
          </aside>

          {/* College Grid */}
          <div className="flex-1">
            {filteredColleges.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredColleges.map((college) => (
                  <CollegeCard key={college.id} college={college} />
                ))}
              </div>
            ) : (
              <Card>
                <CardContent className="p-12 text-center">
                  <p className="text-gray-600 mb-4">
                    No colleges found matching your criteria
                  </p>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setSelectedCourses([]);
                      setSelectedModes([]);
                      setFeeRange([50000, 250000]);
                    }}
                  >
                    Clear Filters
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}