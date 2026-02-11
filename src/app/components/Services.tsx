import { 
  Stethoscope, 
  Baby, 
  Heart, 
  TestTube, 
  Pill, 
  Ambulance,
  Eye,
  Bone,
  Activity,
  Syringe,
  UserCheck,
  Thermometer
} from 'lucide-react';

export function Services() {
  const services = [
    {
      icon: Stethoscope,
      title: 'General Medicine',
      description: 'Comprehensive primary care services for common illnesses, chronic disease management, health check-ups, and preventive care.',
      features: ['Health Screenings', 'Disease Management', 'Preventive Care', 'Medical Consultations'],
    },
    {
      icon: Baby,
      title: 'Pediatrics',
      description: 'Specialized medical care for infants, children, and adolescents with a focus on growth, development, and childhood diseases.',
      features: ['Well-Child Visits', 'Vaccinations', 'Growth Monitoring', 'Childhood Illness Care'],
    },
    {
      icon: Heart,
      title: 'Maternity Care',
      description: 'Complete maternal healthcare services including prenatal care, safe delivery, and comprehensive postnatal support.',
      features: ['Prenatal Check-ups', 'Delivery Services', 'Postnatal Care', 'Breastfeeding Support'],
    },
    {
      icon: TestTube,
      title: 'Laboratory Services',
      description: 'Modern diagnostic laboratory with advanced equipment for accurate and timely test results.',
      features: ['Blood Tests', 'Urinalysis', 'Microscopy', 'Clinical Chemistry'],
    },
    {
      icon: Pill,
      title: 'Pharmacy',
      description: 'On-site pharmacy stocked with quality medications and pharmaceutical care services.',
      features: ['Prescription Medications', 'Over-the-Counter Drugs', 'Pharmaceutical Counseling', 'Drug Information'],
    },
    {
      icon: Ambulance,
      title: 'Emergency Care',
      description: '24/7 emergency medical services with trained staff and equipment to handle urgent medical situations.',
      features: ['24/7 Availability', 'Trauma Care', 'Emergency Medicine', 'Critical Care'],
    },
    {
      icon: Syringe,
      title: 'Vaccination Services',
      description: 'Comprehensive immunization programs for children and adults to prevent infectious diseases.',
      features: ['Childhood Vaccines', 'Adult Immunizations', 'Travel Vaccines', 'Vaccine Records'],
    },
    {
      icon: Activity,
      title: 'Minor Surgery',
      description: 'Minor surgical procedures performed safely in our well-equipped treatment rooms.',
      features: ['Wound Repair', 'Abscess Drainage', 'Minor Procedures', 'Suturing'],
    },
    {
      icon: UserCheck,
      title: 'Health Screening',
      description: 'Comprehensive health screening packages to detect and prevent health issues early.',
      features: ['Physical Examinations', 'Diagnostic Tests', 'Health Assessments', 'Follow-up Care'],
    },
    {
      icon: Thermometer,
      title: 'Chronic Disease Management',
      description: 'Ongoing care and support for patients with chronic conditions like diabetes and hypertension.',
      features: ['Regular Monitoring', 'Medication Management', 'Lifestyle Counseling', 'Complication Prevention'],
    },
    {
      icon: Eye,
      title: 'Basic Eye Care',
      description: 'Basic ophthalmology services including eye examinations and treatment of common eye conditions.',
      features: ['Eye Examinations', 'Vision Screening', 'Eye Infection Treatment', 'Referral Services'],
    },
    {
      icon: Bone,
      title: 'Orthopedic Consultation',
      description: 'Assessment and initial management of musculoskeletal conditions and injuries.',
      features: ['Fracture Care', 'Sprains & Strains', 'Joint Problems', 'Specialist Referrals'],
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Our Medical Services</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Comprehensive healthcare services designed to meet all your medical needs with excellence and compassion
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow-sm hover:shadow-lg transition-shadow p-6"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center">
                    <service.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">{service.title}</h3>
                  </div>
                </div>
                <p className="text-gray-600 text-sm mb-4">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="text-sm text-gray-600 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 bg-blue-600 rounded-full"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Info */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Quality Care</h3>
              <p className="text-gray-600 text-sm">
                All services delivered with the highest standards of medical care and patient safety
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <UserCheck className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Expert Team</h3>
              <p className="text-gray-600 text-sm">
                Experienced healthcare professionals dedicated to your health and wellbeing
              </p>
            </div>
            <div className="text-center p-6">
              <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Activity className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">Modern Equipment</h3>
              <p className="text-gray-600 text-sm">
                State-of-the-art medical technology for accurate diagnosis and effective treatment
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
