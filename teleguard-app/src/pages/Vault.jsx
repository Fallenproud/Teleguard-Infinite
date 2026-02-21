import React from 'react';
import { MdSearch, MdLock, MdCloudUpload, MdGridView, MdViewList, MdDeleteForever, MdPictureAsPdf, MdImage, MdFolderZip, MdVpnKey, MdLockClock, MdNoEncryption, MdVisibility, MdSchedule, MdStorage, MdInfo, MdArrowForward } from 'react-icons/md';

const Vault = () => {
  const files = [
    {
      id: 1,
      name: 'financial_audit_2023.pdf.enc',
      size: '12.4 MB',
      type: 'pdf',
      hash: '4b28...e91f',
      status: 'active',
      icon: MdPictureAsPdf,
      preview: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD8nrV-bUlXgnq13Z36ATFpIpV4f_FYF3FC5ZP5j1BVaBwmZdnOT5uz91afSMQ_mB3F0Cs0Gyysdvjx07Bej-2iEis7ojCCJnIefAWocS60w6DLsPC9dOPQjC6nhY4ugfVlu7ZUGyWr_mta19gk3XfLzgb4mxGYBuqGJ11mE5LtFwtIM7lU1oUJr0cIdHjrJOp0TvQSjafIVPTilV_CPv6XtsgYKYRR0LxXCLDQPW3kmJMrh3_cpkH0NOhjz7Yh223RPjzOyBSOKs_p'
    },
    {
      id: 2,
      name: 'identity_proof_node_A.jpg.aes',
      size: '4.8 MB',
      type: 'image',
      hash: 'f8a1...7cc3',
      status: 'expired',
      icon: MdImage,
      preview: 'https://lh3.googleusercontent.com/aida-public/AB6AXuADpHpilqaPizb2MSoion-XAe8CS454sYRyMVrQ4U-S99FfBUN-STQsB4Ui80gs8cxwXle6tLbPVANoOnYpngxT496uySBwtWGbMiUA-w_VAwImdiYgXVg5IvQ1gNj4x-ZPqu0OwtZ8LwRsqHIMv73fNbb-SCvRjdKbnxQJCC9AiPnLdXoxLcH0zcNq3hI12Oq_rBZf5tX6nZyJx3PipIPtdBU-7U8RSoubDkBZHJTqNt5CsMQyeZxxzTF0Td2Jxi-1FE63U2HbXOhF'
    },
    {
      id: 3,
      name: 'project_alpha_archive.tar.gz',
      size: '842.1 MB',
      type: 'archive',
      hash: 'z019...22bc',
      status: 'active',
      icon: MdFolderZip,
      preview: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAY2pPhfu8PsOiwhgjU8FqyCmnFYccaa_ERSyyVv1Vf32ySi-zf3yB3kFeBbcqj6boLW3zprOXZiRzUW9UuwuaU0Gq9C-0-uEv7HV7PtJpszkgcTgtG062QnBW-Q4h56xUdDuB7D1pOi09CpUO2-zxMdVaO-X7IKEk2gDaEiyQVS5f3Q8od4N56NBkF7uEPCwGI3YnI8WHEAhrs4-2reunMmRAyd9CeO1zRsqgGivVBTPrnL0_VydGhuEyX8zAqjQbJDj-DPbvj7aw-'
    },
    {
      id: 4,
      name: 'private_node_secret.key',
      size: '2 KB',
      type: 'key',
      hash: '99x2...dd01',
      status: 'hardened',
      icon: MdVpnKey,
      preview: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCkyw5hPj3QEvxnYhm9CVH9Ef9NyBMw1tAWSe4d8wA_m85duOFIrl1DM6rITEWeEN21fhAAFS8oiMus5V2Q0KVPprM90OD71CIxyBgb1KcKIpPyfFMUDAQLo9YubN-SnOOjv3Rw1MHQ-f19m0D6gq23rHknnZGemHbN92uFYQXR4_wo4HDQjAVZ0p7Oa-TdRSVx6N_X48jo2ibYV4u8hCouF5fCcy9U0f_1r6KduDyAo2u-WCi12oSaUIkK-5xC1tJcCr0nDMDDciie'
    }
  ];

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Top Header */}
        <header className="h-20 border-b border-vault-border flex items-center justify-between px-8 z-10 shrink-0 bg-background-light dark:bg-background-dark/80 backdrop-blur-md">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <MdSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500 text-xl" />
              <input
                type="text"
                className="bg-background-dark border border-vault-border rounded-xl pl-10 pr-4 py-2 w-80 text-sm focus:ring-1 focus:ring-primary focus:border-primary outline-none text-slate-300 placeholder-slate-500"
                placeholder="Search encrypted hash..."
              />
            </div>
          </div>
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2 text-sm">
              <span className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]"></span>
              <span className="text-slate-400">Zero-Knowledge Mesh Active</span>
            </div>
            <button className="flex items-center space-x-2 bg-primary text-background-dark font-bold px-5 py-2 rounded-xl shimmer-glow hover:opacity-90 transition-all">
              <MdLock className="text-lg" />
              <span>VAULT LOCK</span>
            </button>
          </div>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-8 space-y-8 relative z-10">
          {/* Upload Zone */}
          <div className="relative group">
            <div className="absolute inset-0 bg-primary/10 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative border-2 border-dashed border-primary/30 rounded-2xl p-10 flex flex-col items-center justify-center bg-primary/5 hover:border-primary/60 transition-colors cursor-pointer group">
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <MdCloudUpload className="text-3xl text-primary" />
              </div>
              <h2 className="text-xl font-semibold mb-1 text-slate-200">Upload & Encrypt</h2>
              <p className="text-slate-400 text-sm">Drag files here or <span className="text-primary hover:underline">browse your node</span></p>
            </div>
          </div>

          {/* Section Header */}
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-medium text-slate-200 flex items-center">
              Recent Secure Files
              <span className="ml-3 px-2 py-0.5 bg-slate-800 text-[10px] rounded border border-slate-700 uppercase tracking-widest text-slate-400">Grid View</span>
            </h3>
            <div className="flex bg-slate-800/50 p-1 rounded-lg border border-vault-border">
              <button className="p-1 rounded bg-primary/20 text-primary">
                <MdGridView className="text-lg" />
              </button>
              <button className="p-1 rounded text-slate-500 hover:text-slate-300">
                <MdViewList className="text-lg" />
              </button>
            </div>
          </div>

          {/* Files Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {files.map((file) => (
              <div key={file.id} className="glass p-5 rounded-xl flex flex-col group relative transition-all hover:translate-y-[-4px] hover:shadow-2xl">
                <div className="absolute top-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity z-20">
                  <button className="p-1.5 bg-slate-900/80 rounded hover:text-red-400 transition-colors" title="Shred Permanently">
                    <MdDeleteForever className="text-lg" />
                  </button>
                </div>

                <div className="w-full h-40 rounded-lg mb-4 hash-icon flex items-center justify-center overflow-hidden border border-vault-border relative">
                  <img src={file.preview} alt="" className="absolute inset-0 w-full h-full object-cover opacity-30 mix-blend-overlay" />
                  <div className="relative w-16 h-16 bg-slate-900/80 rounded-lg border border-primary/20 flex items-center justify-center z-10">
                    <file.icon className="text-3xl text-primary" />
                  </div>
                </div>

                <div className="space-y-1">
                  <h4 className="font-medium truncate text-slate-100" title={file.name}>{file.name}</h4>
                  <div className="flex items-center justify-between text-[11px] text-slate-400">
                    <span>{file.size}</span>
                    <div className={`flex items-center space-x-1 ${file.status === 'expired' ? 'text-red-400' : 'text-primary'}`}>
                      {file.status === 'expired' ? <MdNoEncryption className="text-[12px]" /> : <MdLockClock className="text-[12px]" />}
                      <span>{file.status === 'active' ? 'Key Active' : file.status === 'expired' ? 'Key Expired' : 'Hardened'}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-4 border-t border-vault-border flex items-center justify-between">
                  <span className="text-[10px] text-slate-500 font-mono">HASH: {file.hash}</span>
                  {file.status === 'active' && (
                    <button className="text-xs text-primary font-semibold hover:underline flex items-center">
                      DECRYPT <MdArrowForward className="text-sm ml-1" />
                    </button>
                  )}
                  {file.status === 'expired' && (
                     <button className="text-xs text-slate-400 font-semibold hover:text-white transition-colors flex items-center">
                        RENEW KEY
                     </button>
                  )}
                   {file.status === 'hardened' && (
                    <button className="text-xs text-primary font-semibold hover:underline flex items-center">
                      REVEAL <MdVisibility className="text-sm ml-1" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

           {/* Footer Status Bar */}
            <div className="flex items-center justify-between pt-10 pb-6 border-t border-vault-border text-slate-500 text-xs">
                <div className="flex items-center space-x-6">
                    <div className="flex items-center space-x-2">
                        <MdSchedule className="text-sm" />
                        <span>Last Sync: Just now</span>
                    </div>
                    <div className="flex items-center space-x-2">
                        <MdStorage className="text-sm" />
                        <span>Node: AMSTERDAM-01</span>
                    </div>
                </div>
                <div className="flex items-center space-x-1 hover:text-primary cursor-pointer transition-colors">
                    <MdInfo className="text-sm" />
                    <span>System Health: Nominal</span>
                </div>
            </div>
        </div>
    </div>
  );
};

export default Vault;
