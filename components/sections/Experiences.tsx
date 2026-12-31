import Modal from "../Modal";

export default function Experiences() {
  return (
    <div className="flex px-10 mt-[25vh] items-center gap-x-5 justify-center">
      <div>
        <h2 className="text-xl mb-4">Experiences</h2>
        <div className="grid grid-cols-3 gap-4">
          <Modal buttonContent="Hello World">
            <div className="flex flex-col items-center justify-center h-full">
              <h2 className="text-xl mb-4">Hello World</h2>
              <p className="text-xs">
                This is a simple modal example. You can put any content here.
              </p>
            </div>
          </Modal>
        </div>
        <p className="text-xs">
          I have worked as a software developer for over 5 years, building
          applications for a variety of industries. I have experience with both
          frontend and backend technologies, and I am comfortable working with a
          wide range of tools and frameworks.
        </p>
        <p className="text-xs mt-2">
          Some of the technologies I have worked with include React, Vue, .NET,
          Express.js, and React Native. I have also worked with databases such
          as MySQL, MongoDB, and SQLite, and I am familiar with cloud services
          such as AWS and Azure.
        </p>
      </div>
    </div>
  );
}
