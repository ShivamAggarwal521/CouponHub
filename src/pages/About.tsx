import React from 'react';
import { Link } from 'react-router-dom';
import {
  Shield,
  Users,
  TrendingUp,
  Star,
  Sparkles,
  CheckCircle,
  Lock,
  Clock,
  HeartHandshake,
  ArrowRight,
  DollarSign,
} from 'lucide-react';

const About: React.FC = () => {
  const stats = [
    {
      icon: Users,
      value: '50,000+',
      label: 'Active Users',
      color: 'bg-blue-100 text-blue-600',
    },
    {
      icon: TrendingUp,
      value: '₹2.5 Crore',
      label: 'Money Saved',
      color: 'bg-green-100 text-green-600',
    },
    {
      icon: Star,
      value: '4.8/5',
      label: 'User Rating',
      color: 'bg-purple-100 text-purple-600',
    },
    {
      icon: Shield,
      value: '100%',
      label: 'Escrow Protected',
      color: 'bg-indigo-100 text-indigo-600',
    },
  ];

  const values = [
    {
      icon: Shield,
      title: 'Trust & Safety First',
      description:
        'Every seller goes through identity verification, and every transaction is protected by escrow until you confirm your coupon works.',
      iconBg: 'bg-blue-100 text-blue-600',
    },
    {
      icon: Sparkles,
      title: 'Zero Waste Savings',
      description:
        'Millions of reward vouchers expire unused every year. We connect people who have spare coupons with buyers who actually need them.',
      iconBg: 'bg-purple-100 text-purple-600',
    },
    {
      icon: Clock,
      title: 'Instant & Seamless',
      description:
        'From listing a voucher in under two minutes to receiving verified codes right after checkout, everything is built for speed.',
      iconBg: 'bg-green-100 text-green-600',
    },
    {
      icon: HeartHandshake,
      title: 'Fair Value for Everyone',
      description:
        'Buyers enjoy deep discounts on everyday brands while sellers turn dormant rewards from Paytm, PhonePe, Swiggy, and more into real cash.',
      iconBg: 'bg-orange-100 text-orange-600',
    },
  ];

  const commitments = [
    'Verified seller identities and transparent community ratings',
    'Escrow-backed payments with a 24-hour verification window',
    'Instant digital delivery with clear redemption instructions',
    'Dedicated support and fair dispute resolution',
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            About CouponHub
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
            India&apos;s trusted peer-to-peer marketplace turning unused vouchers and reward
            coupons into real savings and instant cash.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="text-center p-6 rounded-2xl bg-gray-50 hover:shadow-md transition-all duration-300 animate-fadeInUp"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div
                  className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${stat.color}`}
                >
                  <stat.icon size={30} />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</h2>
                <p className="text-gray-600 font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story & Mission */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <span className="inline-block bg-blue-100 text-blue-700 text-sm font-semibold px-4 py-1.5 rounded-full">
                Our Story
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
                Built so great deals never go to waste
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                Every day, shoppers earn scratch cards, cashback vouchers, and brand discounts
                across payment apps, food delivery services, and e-commerce platforms—only to
                watch most of them expire unused.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                We created CouponHub to give those unused coupons a second life. Sellers unlock
                value from rewards they wouldn&apos;t use, and buyers save more on brands they
                already shop with—all inside a verified, escrow-protected marketplace.
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
              <div className="flex items-center space-x-3 mb-6">
                <div className="bg-green-100 p-3 rounded-xl text-green-600">
                  <Lock size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900">Our Promise</h3>
                  <p className="text-sm text-gray-500">Safe, transparent trading on every order</p>
                </div>
              </div>
              <ul className="space-y-4">
                {commitments.map((item, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <CheckCircle className="text-green-500 mt-0.5 flex-shrink-0" size={20} />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 pt-6 border-t border-gray-100 flex flex-wrap gap-4">
                <Link
                  to="/how-it-works"
                  className="text-blue-600 font-semibold hover:text-blue-700 flex items-center space-x-1"
                >
                  <span>See how it works</span>
                  <ArrowRight size={16} />
                </Link>
                <Link
                  to="/safety"
                  className="text-gray-600 font-semibold hover:text-gray-900 flex items-center space-x-1"
                >
                  <span>Read safety guidelines</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What Drives Us
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The principles behind every coupon listed, verified, and redeemed on our platform
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-2xl p-8 hover:shadow-lg transition-all duration-300 border border-gray-100"
              >
                <div className="flex items-start space-x-4">
                  <div className={`p-3 rounded-xl flex-shrink-0 ${value.iconBg}`}>
                    <value.icon size={28} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{value.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{value.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-purple-700 text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Start Saving or Earning?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join thousands of smart shoppers already buying and selling verified coupons across India.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/browse"
              className="bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-blue-50 transition-all duration-300 shadow-lg flex items-center justify-center space-x-2"
            >
              <span>Browse Coupons</span>
              <ArrowRight size={20} />
            </Link>
            <Link
              to="/sell"
              className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white hover:text-blue-600 transition-all duration-300 flex items-center justify-center space-x-2"
            >
              <span>Sell Your Coupon</span>
              <DollarSign size={20} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
