import { assets } from "../assets/assets";
import { motion } from "framer-motion";

const Description = () => {
  return (
    <motion.div
      className="flex flex-col items-center justify-center my-24 py-6 md:px-28"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      whileInView={{ opacity : 1, y: 0}}
      viewport={{ once: true }}
    >
      <h1 className="text-3xl sm:text-4xl font-semibold mb-2">
        Create AI Images
      </h1>

      <p className="text-gray-500 mb-8">
        Turn your imagination into visuals.
      </p>

      <div className="flex flex-col md:flex-row items-center gap-5 md:gap-14">

        <img
          src={assets.sample_img_1}
          alt="Sample"
          className="w-80 xl:w-96 rounded-lg"
        />

        <div>
          <h2 className="text-2xl font-semibold mb-4">
            Introducing the AI-Powered Text to Image Generator
          </h2>

          <p className="text-gray-600 mb-4">
            Easily bring your ideas to life with our free AI image generator.
            Whether you need stunning visuals or unique imagery, our tool
            transforms your text into eye-catching images with just a few
            clicks. Imagine it, describe it, and watch it come to life
            instantly.
          </p>

          <p className="text-gray-600"> Simply type in a text prompt , and our cutting-edge AI will generate high-quality images in seconds.From product visuals to character designs and portraits, even concepts that dont yet exist can be visualized effortlessly.Powered by advanced AI technology, the creative possibilities are limitless!</p>

        </div>

      </div>

    </motion.div>
  );
};

export default Description;