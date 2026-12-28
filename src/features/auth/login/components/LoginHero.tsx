import {
  IconClockFilled,
  IconShieldHalfFilled,
  IconTruckFilled,
} from "@tabler/icons-react";
import Image from "next/image";
import cartImage from "@/assets/images/login-cart.png";

export default function LoginHero() {
  return (
    <>
      {/* <!-- Left Side - Image/Branding --> */}
      <div className="hidden lg:block">
        <div className="space-y-6 text-center">
          <div className="relative h-96 overflow-hidden rounded-2xl shadow-lg">
            <Image
              fill
              sizes="(min-width: 1024px) 600px, 1px"
              className="object-cover"
              src={cartImage}
              alt="A shopping cart full of fresh vegetables"
            />
          </div>
          <div className="space-y-4">
            <h2 className="text-3xl font-bold text-gray-800">
              FreshCart - Your One-Stop Shop for Fresh Products
            </h2>
            <p className="text-lg text-gray-600">
              Join thousands of happy customers who trust FreshCart for their
              daily grocery needs
            </p>
            <div className="flex items-center justify-center space-x-8 text-sm text-gray-500">
              <div className="flex items-center">
                <IconTruckFilled size={18} className="text-primary-600 mr-2" />
                Free Delivery
              </div>
              <div className="flex items-center">
                <IconShieldHalfFilled
                  size={18}
                  className="text-primary-600 mr-2"
                />
                Secure Payment
              </div>
              <div className="flex items-center">
                <IconClockFilled size={18} className="text-primary-600 mr-2" />
                24/7 Support
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
