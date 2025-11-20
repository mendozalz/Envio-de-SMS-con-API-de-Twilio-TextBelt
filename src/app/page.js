'use client'

function Page() {
    const handleSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const phoneNumber = formData.get("phoneNumber");
        const message = formData.get("message");

        console.log(formData.get("phoneNumber"), formData.get("message"));
        
        const res = await fetch('/api/sms', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ phoneNumber, message })
        })

        const data = await res.json();
        if (res.status === 200) {
            alert("Message sent successfully!");
        } else {
            alert("Error sending message: " + data.message);
        }
    }
  return (
    <div className="flex items-center justify-center h-screen">
      <form className="bg-slate-900 p-10" onSubmit={handleSubmit}>
        <h1 className="text-white text-3xl font-bold">Send an SMS</h1>

        <label htmlFor="" className="text-white block my-4">
          Write your phone number here:
        </label>
        <input
          name="phoneNumber"
          type="tel"
          placeholder="Write your phone number here"
          className="px-3 py-1 rounded-md block bg-slate-500 w-full"
        />

        <label htmlFor="" className="text-white block my-4">
          Write your message here:
        </label>
        <textarea
          name="message"
          placeholder="Write your message here"
          className="px-3 py-1 rounded-md w-full bg-slate-500"
        ></textarea>

        <button className="bg-blue-500 text-white px-3 py-1 rounded-md inline-block w-full mt-4">
          Send
        </button>
      </form>
    </div>
  );
}
export default Page
