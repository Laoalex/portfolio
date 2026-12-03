export default function Contact() {
    return (
        <section class="bg-[#0e0b14] dark:bg-gray-900">
        <div className="grid col-2"></div>
            <div className="border border-rounded-lg border-[#5e3b7e] bg-[#110b1d] py-8 lg:py-16 px-4 mx-auto max-w-screen-md">
                <div class="py-8 lg:py-16 px-4 mx-auto max-w-screen-md">
                    <h2 class="mb-4 text-4xl tracking-tight font-extrabold text-center text-[#f5efff] dark:text-white">Me contacter</h2>
                    <form action="#" class="space-y-8">
                        <div>
                            <label for="name" class="block mb-2 text-sm font-medium text-[#f5efff] dark:text-gray-300">Votre nom</label>
                            <input type="text" id="name" class="shadow-sm bg-[#110b1d] border border-[#5e3b7e] text-[#f5efff] text-sm rounded-lg focus:ring-primary-500 focus:border-primary-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500 dark:shadow-sm-light" placeholder="John Doe" required></input>
                        </div>
                        <div>
                            <label for="email" class="block mb-2 text-sm font-medium text-[#f5efff] dark:text-gray-300">Votre email</label>
                            <input type="email" id="email" class="shadow-sm bg-[#110b1d] border border-[#5e3b7e] text-[#f5efff] text-sm rounded-lg focus:ring-primary-500 focus:border-primary-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500 dark:shadow-sm-light" placeholder="azerty@hotmail.com" required></input>
                        </div>
                        <div>
                            <label for="subject" class="block mb-2 text-sm font-medium text-[#f5efff] dark:text-gray-300">Sujet</label>
                            <input type="text" id="subject" class="block p-3 w-full text-sm text-[#f5efff] bg-[#110b1d] rounded-lg border border-[#5e3b7e] shadow-sm focus:ring-primary-500 focus:border-primary-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500 dark:shadow-sm-light" placeholder="Faites-nous part de votre demande" required></input>
                        </div>
                        <div class="sm:col-span-2">
                            <label for="message" class="block mb-2 text-sm font-medium text-[#f5efff] dark:text-gray-400">Votre message</label>
                            <textarea id="message" rows="6" class="block p-2.5 w-full text-sm text-[#f5efff] bg-[#110b1d] rounded-lg shadow-sm border border-[#5e3b7e] focus:ring-primary-500 focus:border-primary-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500" placeholder="Laissez un commentaire..."></textarea>
                        </div>
                        <button type="submit" class="bg-linear-to-r from-bg-[#110b1d] via-[#5E0037] to-[#5E0259] py-3 px-5 text-sm font-medium text-center text-white rounded-lg bg-primary-700 sm:w-fit hover:bg-primary-800 focus:ring-4 focus:outline-none focus:ring-primary-300 dark:bg-primary-600 dark:hover:bg-primary-700 dark:focus:ring-primary-800">Send message</button>
                    </form>
                </div>
            </div>
        </section>
    );
}