import React from 'react';
import { FaFacebook, FaInstagram, FaTwitter, FaTwitterSquare } from 'react-icons/fa';
import { FaSquareXTwitter } from "react-icons/fa6";

const Footer = () => {
    return (
        <div>
            <footer class="bg-[#023154] text-white py-8 mt-16">
                <div class="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
                        {/* <!-- Footer Left: Logo and Description --> */}
                        <div>
                            <a href="#" class="text-2xl font-bold text-[#078ff7] transition">
                               <span class="text-white">Doctor</span>List
                            </a>
                            <p class="mt-2 text-gray-400 text-sm">
                            সুস্থ আহার গ্রহণ করুন – প্রচুর ফল, সবজি, প্রোটিন ও ফাইবার সমৃদ্ধ খাবার খান.
                            </p>
                        </div>

                        {/* <!-- Footer Center: Useful Links --> */}
                        <div>
                            <h3 class="text-lg font-semibold text-white">Quick Links</h3>
                            <ul class="mt-4 space-y-2">
                                <li><a href="#" class="text-gray-400 hover:text-gray-300 transition">Home</a></li>
                                <li><a href="#" class="text-gray-400 hover:text-gray-300 transition">About</a></li>
                                <li><a href="#" class="text-gray-400 hover:text-gray-300 transition">Templates</a></li>
                                <li><a href="#" class="text-gray-400 hover:text-gray-300 transition">Services</a></li>
                                <li><a href="#" class="text-gray-400 hover:text-gray-300 transition">Blog</a></li>
                                <li><a href="#" class="text-gray-400 hover:text-gray-300 transition">Contact</a></li>
                            </ul>
                        </div>
                        {/* <!-- Footer New Links Section --> */}
                        <div>
                            <h3 class="text-lg font-semibold text-white">More Links</h3>
                            <ul class="mt-4 space-y-2">
                                <li><a href="#" class="text-gray-400 hover:text-gray-300 transition">Privacy Policy</a></li>
                                <li><a href="#" class="text-gray-400 hover:text-gray-300 transition">Terms of Service</a></li>
                                <li><a href="#" class="text-gray-400 hover:text-gray-300 transition">Help Center</a></li>
                                <li><a href="#" class="text-gray-400 hover:text-gray-300 transition">FAQ</a></li>
                                <li><a href="#" class="text-gray-400 hover:text-gray-300 transition">Affiliate Program</a></li>
                            </ul>
                        </div>
                        {/* <!-- Footer Right: Social Media & Contact --> */}
                        <div>
                            <h3 class="text-lg font-semibold text-white">Follow Us</h3>
                            <div class="mt-4 flex space-x-4">
                                <a href="#" class="text-gray-400 text-xl  hover:text-gray-300 transition">
                                <FaSquareXTwitter />
                                </a>
                                <a href="#" class="text-gray-400 text-xl hover:text-gray-300 transition">
                                <FaInstagram />
                                </a>
                                <a href="#" class="text-gray-400 text-xl  hover:text-gray-300 transition">
                                <FaFacebook />
                                </a>
                            </div>
                            <p class="mt-4 text-gray-400 text-sm">Email: support@templatesee.com</p>
                        </div>


                    </div>

                    {/* <!-- Footer Bottom: Copyright --> */}
                    <div class="mt-8 border-t border-gray-700 pt-4 text-center text-gray-400 text-sm">
                        <p>© 2025 DoctorList. All rights reserved.</p>
                    </div>
                </div>
            </footer>

        </div>
    );
};

export default Footer;