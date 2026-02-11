import { Mail, Phone, Award } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Doctors() {
  const doctors = [
    {
      name: 'Dr. Abebe Tadesse',
      specialty: 'General Practitioner',
      qualification: 'MD, General Medicine',
      experience: '15+ years',
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBBZnJpY2FuJTIwZG9jdG9yJTIwc3RldGhvc2NvcGV8ZW58MXx8fHwxNzcwODA3NTg1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      email: 'dr.abebe@familyclinicam.et',
      phone: '+251-46-881-1235',
      about: 'Specialized in family medicine with extensive experience in managing chronic diseases and preventive healthcare.',
    },
    {
      name: 'Dr. Mekdes Bekele',
      specialty: 'Pediatrician',
      qualification: 'MD, Pediatrics',
      experience: '12+ years',
      image: 'https://images.unsplash.com/photo-1576669801945-7a346954da5a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmZW1hbGUlMjBkb2N0b3IlMjBBZnJpY2FuJTIwaGVhbHRoY2FyZXxlbnwxfHx8fDE3NzA4MDc1ODZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      email: 'dr.mekdes@familyclinicam.et',
      phone: '+251-46-881-1236',
      about: 'Dedicated to providing comprehensive care for children from infancy through adolescence with a gentle and caring approach.',
    },
    {
      name: 'Dr. Dawit Alemayehu',
      specialty: 'Internal Medicine',
      qualification: 'MD, Internal Medicine',
      experience: '10+ years',
      image: 'https://images.unsplash.com/photo-1758691463084-17ed846d4a50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwY29uc3VsdGF0aW9uJTIwcGF0aWVudHxlbnwxfHx8fDE3NzA4MDc1ODZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      email: 'dr.dawit@familyclinicam.et',
      phone: '+251-46-881-1237',
      about: 'Expert in diagnosing and treating complex medical conditions with a focus on evidence-based medicine.',
    },
    {
      name: 'Dr. Sara Getachew',
      specialty: 'Obstetrician & Gynecologist',
      qualification: 'MD, OB/GYN',
      experience: '14+ years',
      image: 'https://images.unsplash.com/photo-1576669801945-7a346954da5a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmZW1hbGUlMjBkb2N0b3IlMjBBZnJpY2FuJTIwaGVhbHRoY2FyZXxlbnwxfHx8fDE3NzA4MDc1ODZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      email: 'dr.sara@familyclinicam.et',
      phone: '+251-46-881-1238',
      about: 'Committed to providing exceptional maternal and women\'s healthcare with compassion and expertise.',
    },
    {
      name: 'Dr. Solomon Tesfaye',
      specialty: 'Emergency Medicine',
      qualification: 'MD, Emergency Medicine',
      experience: '8+ years',
      image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBBZnJpY2FuJTIwZG9jdG9yJTIwc3RldGhvc2NvcGV8ZW58MXx8fHwxNzcwODA3NTg1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      email: 'dr.solomon@familyclinicam.et',
      phone: '+251-46-881-1239',
      about: 'Skilled in managing critical and acute medical emergencies with quick decision-making and advanced life support.',
    },
    {
      name: 'Dr. Hanan Mohammed',
      specialty: 'General Practitioner',
      qualification: 'MD, Family Medicine',
      experience: '9+ years',
      image: 'https://images.unsplash.com/photo-1576669801945-7a346954da5a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmZW1hbGUlMjBkb2N0b3IlMjBBZnJpY2FuJTIwaGVhbHRoY2FyZXxlbnwxfHx8fDE3NzA4MDc1ODZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      email: 'dr.hanan@familyclinicam.et',
      phone: '+251-46-881-1240',
      about: 'Passionate about holistic family care and building long-term relationships with patients.',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Our Medical Team</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Meet our experienced and dedicated healthcare professionals committed to providing you with the best medical care
            </p>
          </div>
        </div>
      </section>

      {/* Doctors Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {doctors.map((doctor, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow-sm hover:shadow-lg transition-shadow overflow-hidden"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <ImageWithFallback
                    src={doctor.image}
                    alt={doctor.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-gray-900 text-xl mb-1">{doctor.name}</h3>
                  <p className="text-blue-600 font-medium mb-2">{doctor.specialty}</p>
                  
                  <div className="flex items-center gap-2 text-sm text-gray-600 mb-3">
                    <Award className="w-4 h-4" />
                    <span>{doctor.qualification}</span>
                  </div>
                  
                  <p className="text-sm text-gray-600 mb-4">{doctor.about}</p>
                  
                  <div className="border-t pt-4 space-y-2">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Mail className="w-4 h-4 flex-shrink-0" />
                      <span className="truncate">{doctor.email}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Phone className="w-4 h-4 flex-shrink-0" />
                      <span>{doctor.phone}</span>
                    </div>
                  </div>
                  
                  <div className="mt-4 pt-4 border-t">
                    <div className="text-sm">
                      <span className="font-medium text-gray-900">Experience: </span>
                      <span className="text-blue-600">{doctor.experience}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Values */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Commitment to Excellence</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our medical team is dedicated to providing compassionate, patient-centered care
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Highly Qualified</h3>
              <p className="text-gray-600 text-sm">
                All our doctors are board-certified with extensive training and experience
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Continuous Learning</h3>
              <p className="text-gray-600 text-sm">
                Regular training and education to stay updated with latest medical advances
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Patient-Centered</h3>
              <p className="text-gray-600 text-sm">
                Your health and comfort are our top priorities in everything we do
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
