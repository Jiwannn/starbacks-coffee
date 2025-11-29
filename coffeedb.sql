-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Nov 29, 2025 at 06:14 AM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `coffeedb`
--

-- --------------------------------------------------------

--
-- Table structure for table `contacts`
--

CREATE TABLE `contacts` (
  `id` int(6) UNSIGNED NOT NULL,
  `name` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `phone` varchar(20) DEFAULT NULL,
  `subject` varchar(200) DEFAULT NULL,
  `message` text NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `contacts`
--

INSERT INTO `contacts` (`id`, `name`, `email`, `phone`, `subject`, `message`, `created_at`) VALUES
(5, 'Jarnel Alngog', 'jarneljay.alngog@hcdc.edu.ph', '12345678910', 'general', '123123', '2025-11-21 07:28:15'),
(6, 'Jarnel Alngog', 'jarneljay.alngog@hcdc.edu.ph', '12345678910', 'general', 'wewewew', '2025-11-22 04:59:20'),
(7, 'Jarnel Alngog', 'jarneljay.alngog@hcdc.edu.ph', '12345678910', 'general', 'wewewew', '2025-11-22 05:00:32'),
(8, 'Jarnel Alngog', 'jarneljay.alngog@hcdc.edu.ph', '12345678910', 'feedback', 'waw', '2025-11-24 19:34:37');

-- --------------------------------------------------------

--
-- Table structure for table `orders`
--

CREATE TABLE `orders` (
  `id` int(6) UNSIGNED NOT NULL,
  `customer_name` varchar(100) NOT NULL,
  `customer_email` varchar(100) NOT NULL,
  `customer_phone` varchar(20) NOT NULL,
  `customer_address` text NOT NULL,
  `customer_city` varchar(50) NOT NULL,
  `customer_zip` varchar(10) NOT NULL,
  `payment_method` varchar(20) NOT NULL,
  `order_items` text NOT NULL,
  `subtotal` decimal(10,2) NOT NULL,
  `tax` decimal(10,2) NOT NULL,
  `total` decimal(10,2) NOT NULL,
  `order_status` varchar(20) DEFAULT 'pending',
  `order_date` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `orders`
--

INSERT INTO `orders` (`id`, `customer_name`, `customer_email`, `customer_phone`, `customer_address`, `customer_city`, `customer_zip`, `payment_method`, `order_items`, `subtotal`, `tax`, `total`, `order_status`, `order_date`) VALUES
(16, 'Jarnel Alngog', 'jarneljay.alngog@hcdc.edu.ph', '12345678910', 'Block 3 Lot 46 Monte St. Johndorf Community Orange Grove, Matina Pangi', 'Davao', '8000', 'gcash', '[{\"name\":\"Iced Coffee\",\"price\":\"145.00\",\"quantity\":1,\"customizations\":null}]', 145.00, 17.40, 162.40, 'pending', '2025-11-24 18:48:43'),
(17, 'Jarnel Alngog', 'jarneljay.alngog@hcdc.edu.ph', '12345678910', 'Block 3 Lot 46 Monte St. Johndorf Community Orange Grove, Matina Pangi', 'Davao', '8000', 'gcash', '[{\"name\":\"Chocolate Chip\",\"price\":\"165.0000\",\"quantity\":1,\"customization\":{\"size\":\"small\",\"milk\":\"regular\",\"sweetness\":\"normal\",\"toppings\":[],\"temperature\":\"hot\"},\"customizations\":\"Small (12oz), Regular Milk, Normal\"}]', 165.00, 19.80, 184.80, 'pending', '2025-11-24 19:10:44'),
(18, 'Jarnel Alngog', 'jarneljay.alngog@hcdc.edu.ph', '12345678910', 'Block 3 Lot 46 Monte St. Johndorf Community Orange Grove, Matina Pangi', 'Davao', '8000', 'gcash', '[{\"name\":\"Caramel Macchiato\",\"price\":175,\"quantity\":1,\"customization\":{\"size\":\"medium\",\"milk\":\"regular\",\"sweetness\":\"normal\",\"toppings\":[],\"temperature\":\"hot\"},\"customizations\":\"Medium (16oz), Regular Milk, Normal\"}]', 175.00, 21.00, 196.00, 'pending', '2025-11-26 10:33:27');

-- --------------------------------------------------------

--
-- Table structure for table `products`
--

CREATE TABLE `products` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `description` text DEFAULT NULL,
  `price` decimal(10,2) NOT NULL,
  `image` varchar(500) DEFAULT NULL,
  `category` enum('hot','cold','frappe') NOT NULL,
  `is_available` tinyint(1) DEFAULT 1,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `products`
--

INSERT INTO `products` (`id`, `name`, `description`, `price`, `image`, `category`, `is_available`, `created_at`) VALUES
(5, 'Morning Sunrise Espresso', 'A rich, full-bodied espresso with caramel undertones to start your day right.', 120.00, '/espresso.jpg', 'hot', 1, '2025-11-24 15:25:18'),
(6, 'Creamy Latte', 'Our signature latte with organic honey and a dash of cinnamon for a sweet, spicy kick.', 145.00, '/CaffeLatte.jpg', 'hot', 1, '2025-11-24 15:25:18'),
(7, 'Caramel Macchiato', 'Espresso with steamed milk, vanilla syrup, and caramel drizzle for a perfect balance.', 155.00, '/Macchiato.jpg', 'hot', 1, '2025-11-24 15:25:18'),
(8, 'Mocha Supreme', 'Rich chocolate meets our finest espresso, topped with whipped cream and chocolate shavings.', 165.00, '/CaffeMocha.jpg', 'hot', 1, '2025-11-24 15:25:18'),
(9, 'Special Cappuccino', 'Cappuccino is a beloved espresso-based hot coffee drink made with layering of espresso, steamed milk, and milk foam on top.', 135.00, '/Cappuccino.jpg', 'hot', 1, '2025-11-24 15:25:18'),
(10, 'Urban Brew', 'Bold simplicity in every sip, the Americano awakens your senses.', 175.00, '/americano.jpg', 'hot', 1, '2025-11-24 15:25:18'),
(11, 'Iced Caramel Macchiato', 'Espresso with vanilla-flavored syrup, milk and caramel drizzle over ice.', 165.00, '/IcedCaramelMacchiato.jpg', 'cold', 1, '2025-11-24 15:25:18'),
(12, 'Iced Mocha', 'Espresso with chocolate sauce and milk, served over ice.', 175.00, '/Icedmocha.jpg', 'cold', 1, '2025-11-24 15:25:18'),
(13, 'Iced Coffee', 'Freshly brewed coffee served chilled and lightly sweetened over ice.', 145.00, '/icecoffee.jpg', 'cold', 1, '2025-11-24 15:25:18'),
(14, 'Cold Brew', 'Slow-steeped coffee for a smooth, naturally sweet taste.', 155.00, '/ColdBrew.jpg', 'cold', 1, '2025-11-24 15:25:18'),
(15, 'Nitro Cold Brew', 'Cold brew infused with nitrogen for a smooth, cascading effect.', 185.00, '/Nitrocoldbrew.jpg', 'cold', 1, '2025-11-24 15:25:18'),
(16, 'Iced Americano', 'Espresso shots topped with cold water and served over ice.', 145.00, '/iceamericano.webp', 'cold', 1, '2025-11-24 15:25:18'),
(17, 'Caramel Ribbon Crunch', 'Blended coffee with caramel sauce, topped with whipped cream and caramel drizzle.', 195.00, '/caramelribbon.jpg', 'frappe', 1, '2025-11-24 15:25:18'),
(18, 'Mocha Cookie Crumble', 'Blended coffee with chocolate sauce and cookie crumbles, topped with whipped cream.', 185.00, '/mochacookie.jpg', 'frappe', 1, '2025-11-24 15:25:18'),
(19, 'Matcha Cream', 'Blended matcha green tea with milk and whipped cream.', 175.00, '/matchacream.jpg', 'frappe', 1, '2025-11-24 15:25:18'),
(20, 'Chocolate Chip', 'Blended coffee with chocolate chips and whipped cream.', 165.00, '/chocolatechip.jpg', 'frappe', 1, '2025-11-24 15:25:18'),
(21, 'Strawberry Cream', 'Blended strawberry with milk and whipped cream.', 175.00, '/strawberry.jpg', 'frappe', 1, '2025-11-24 15:25:18'),
(22, 'Chocolate Mocha', 'Blended chocolate with coffee and whipped cream.', 175.00, '/chocolatemocha.jpeg', 'frappe', 1, '2025-11-24 15:25:18');

-- --------------------------------------------------------

--
-- Table structure for table `reviews`
--

CREATE TABLE `reviews` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `rating` tinyint(4) NOT NULL,
  `comment` text NOT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT NULL ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `reviews`
--

INSERT INTO `reviews` (`id`, `user_id`, `product_id`, `rating`, `comment`, `created_at`, `updated_at`) VALUES
(1, 2, 12, 5, 'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa', '2025-11-24 16:22:22', NULL),
(4, 2, 6, 2, 'loooooooooooooooool', '2025-11-24 16:24:18', NULL),
(5, 2, 5, 5, 'aaaaaaaaaaaaaaaaaaaaaaa', '2025-11-26 10:28:24', NULL);

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` int(11) NOT NULL,
  `name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `password` varchar(255) NOT NULL,
  `profile_picture` varchar(500) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `password`, `profile_picture`) VALUES
(1, 'Jarnel Alngog', 'jiwann1017@gmail.com', '$2a$10$avhc7I.U8/ykjRSTl64YvunYaYK.Wd4JJKTrm.8WarTptpUPa5EBm', NULL),
(2, 'Jarnel Alngog', 'jarneljay.alngog@hcdc.edu.ph', '$2a$10$qhf.PpN7mg53axn2juhDWug6oFF/Q66RL.D1VdASRzoZyY7ZdaFOu', '/uploads/profiles/profile-1764240297815-174435415.jpg');

-- --------------------------------------------------------

--
-- Table structure for table `wishlist`
--

CREATE TABLE `wishlist` (
  `id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `product_id` int(11) NOT NULL,
  `added_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Indexes for dumped tables
--

--
-- Indexes for table `contacts`
--
ALTER TABLE `contacts`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `orders`
--
ALTER TABLE `orders`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `products`
--
ALTER TABLE `products`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `reviews`
--
ALTER TABLE `reviews`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `unique_user_product` (`user_id`,`product_id`),
  ADD KEY `product_id` (`product_id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- Indexes for table `wishlist`
--
ALTER TABLE `wishlist`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `unique_user_product` (`user_id`,`product_id`),
  ADD KEY `product_id` (`product_id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `contacts`
--
ALTER TABLE `contacts`
  MODIFY `id` int(6) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT for table `orders`
--
ALTER TABLE `orders`
  MODIFY `id` int(6) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=19;

--
-- AUTO_INCREMENT for table `products`
--
ALTER TABLE `products`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=23;

--
-- AUTO_INCREMENT for table `reviews`
--
ALTER TABLE `reviews`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=6;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `wishlist`
--
ALTER TABLE `wishlist`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=13;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `reviews`
--
ALTER TABLE `reviews`
  ADD CONSTRAINT `reviews_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `reviews_ibfk_2` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `wishlist`
--
ALTER TABLE `wishlist`
  ADD CONSTRAINT `wishlist_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `wishlist_ibfk_2` FOREIGN KEY (`product_id`) REFERENCES `products` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
