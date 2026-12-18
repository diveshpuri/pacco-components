import React from 'react'
import { CheckCircle, Users, ShieldCheck, Target, BarChart2, ScanLine, Database } from 'lucide-react'

export default function FifthPage() {
  const advantages = [
    {
      icon: <Target className="w-8 h-8 text-green-600" />,
      title: "Remote Evaluation",
      description: "Evaluate from any location with automated shut-off on daily target completion"
    },
    {
      icon: <Database className="w-8 h-8 text-green-600" />,
      title: "No Manual Records",
      description: "Eliminate manual record-keeping and data entry with digital systems"
    },
    {
      icon: <BarChart2 className="w-8 h-8 text-green-600" />,
      title: "Real-time Feedback",
      description: "User-friendly dashboards providing instant performance insights"
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-green-600" />,
      title: "100% Data Security",
      description: "Question-wise evaluations with complete data protection"
    }
  ]

  const benefits = [
    "Enhances reliability and quality of marking",
    "Efficient use of examiner skills",
    "Digitized answer scripts for increased speed and accuracy",
    "Eliminates unmarked questions and tabulation errors",
    "Secure digital storage with progress monitoring",
    "Resolves logistical challenges and supports RTI compliance"
  ]

  const features = [
    "Use of barcodes to conceal candidate identity",
    "Complete accountability for answer books",
    "Overhead scanning ensures answer book integrity",
    "Auto transfer of marks with page references",
    "Photo capture of evaluator with submitted marks",
    "Moderation and remarking features",
    "Comprehensive support for barcode use on each page"
  ]

  return (
    <div className="bg-white min-h-screen py-16">
      <div className="container mx-auto px-4">
        {/* Header Section */}
        <div className="text-center mb-16">
        <div className="text-center mb-16">
            <h1 className="text-5xl font-extrabold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-600">
            Why Digital Evaluation?
            </h1>
            <div className="w-24 h-1 mx-auto bg-gradient-to-r from-green-400 to-emerald-600 rounded-full"></div> <br />
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Transform your evaluation process with our state-of-the-art digital solution for enhanced accuracy and efficiency
          </p>
          </div>
 
        
        </div>

        {/* Benefits & Features Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {/* Benefits Section */}
          <div className="bg-green-50 p-8 rounded-lg border border-green-200 shadow-md hover:shadow-lg transition-all duration-300">
            <h2 className="text-2xl font-bold text-green-700 mb-6 flex items-center">
              <CheckCircle className="w-7 h-7 mr-2" />
              Key Benefits
            </h2>
            <ul className="space-y-4">
              {benefits.map((benefit, index) => (
                <li key={index} className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-green-600 mr-3 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Features Section */}
          <div className="bg-blue-50 p-8 rounded-lg border border-blue-200 hover:shadow-lg transition-all duration-300">
            <h2 className="text-2xl font-bold text-blue-700 mb-6 flex items-center">
              <ScanLine className="w-7 h-7 mr-2" />
              Solution Features
            </h2>
            <ul className="space-y-4">
              {features.map((feature, index) => (
                <li key={index} className="flex items-start">
                  <ScanLine className="w-5 h-5 text-blue-600 mr-3 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Advantages Section */}
        <div className="mb-16">
        <h2 className="text-4xl text-center font-bold bg-gradient-to-r from-blue-600 to-blue-800 bg-clip-text text-transparent">
        Advantages for Evaluators
          </h2> <br />
      
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {advantages.map((advantage, index) => (
              <div key={index} 
                className="bg-white p-6 rounded-lg shadow-lg border border-gray-200 hover:border-green-500 hover:shadow-lg transition-all duration-300">
                <div className="mb-4">{advantage.icon}</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{advantage.title}</h3>
                <p className="text-gray-600">{advantage.description}</p>
              </div>
            ))}
          </div>
        </div>


      </div>
    </div>
  )
}