import React, { useState } from 'react';

/*
Contact component supports two backends:
 - Formspree (email): set FORMSPREE_ENDPOINT in .env or replace placeholder
 - Google Sheets webhook: set SHEETS_ENDPOINT in .env or replace placeholder

How to use:
 - For Formspree: create a form at https://formspree.io and set endpoint e.g. https://formspree.io/f/yourid
 - For Google Sheets: follow the included Google Apps Script guide to deploy and get a POST URL
*/

export default function Contact(){
  const [form, setForm] = useState({name:'', email:'', message:''});
  const [status, setStatus] = useState(null);

  const handleChange = (e) => setForm({...form, [e.target.name]: e.target.value});

  const sendToFormspree = async (data) => {
    const endpoint = process.env.REACT_APP_FORMSPREE_ENDPOINT || 'https://formspree.io/f/your_form_id';
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {'Accept':'application/json','Content-Type':'application/json'},
      body: JSON.stringify({name:data.name,email:data.email,message:data.message})
    });
    return res.ok;
  };

  const sendToSheets = async (data) => {
    const endpoint = process.env.REACT_APP_SHEETS_ENDPOINT || 'https://script.google.com/macros/s/your_deployed_script_id/exec';
    try{
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {'Content-Type':'application/json'},
        body: JSON.stringify(data)
      });
      const json = await res.json();
      return json && json.result === 'success';
    }catch(e){
      return false;
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    const ok1 = await sendToFormspree(form);
    const ok2 = await sendToSheets(form);
    setStatus( (ok1 || ok2) ? 'sent' : 'error' );
  };

  return (
    <section id="contact" className="px-6 md:px-20 py-14 bg-neutral-900 text-white">
      <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-8">
        <div>
          <h3 className="text-2xl font-bold">Say hello</h3>
          <p className="mt-3 text-slate-300">For commissions, collaborations or press: reach out and we'll reply within 2–3 business days.</p>

          <div className="mt-6 space-y-2 text-sm">
            <div>
              <strong>Email</strong>
              <div className="text-slate-300">hello@saidpiece.bt</div>
            </div>
            <div>
              <strong>Phone</strong>
              <div className="text-slate-300">+975 XX XXX XXX</div>
            </div>
            <div>
              <strong>Studio</strong>
              <div className="text-slate-300">Thimphu, Bhutan</div>
            </div>
          </div>
        </div>

        <form className="p-4 bg-white rounded text-slate-900" onSubmit={handleSubmit}>
          <label className="block text-xs">Name</label>
          <input name="name" value={form.name} onChange={handleChange} className="w-full border p-2 rounded mt-1 text-sm" required />
          <label className="block text-xs mt-3">Email</label>
          <input name="email" value={form.email} onChange={handleChange} className="w-full border p-2 rounded mt-1 text-sm" type="email" required />
          <label className="block text-xs mt-3">Message</label>
          <textarea name="message" value={form.message} onChange={handleChange} className="w-full border p-2 rounded mt-1 text-sm h-28" required />
          <button type="submit" className="mt-4 bg-black text-white px-4 py-2 rounded">Send</button>
          {status === 'sending' && <div className="mt-2 text-sm text-slate-200">Sending…</div>}
          {status === 'sent' && <div className="mt-2 text-sm text-emerald-300">Message sent. Thank you!</div>}
          {status === 'error' && <div className="mt-2 text-sm text-red-400">Error sending message. Check console.</div>}
        </form>
      </div>
    </section>
  );
}
