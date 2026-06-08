import { Link2, ExternalLink, Globe } from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import { trpc } from '@/providers/trpc';

export default function FriendLink() {
  const { isDark } = useTheme();
  const { data: links, isLoading } = trpc.friendLink.list.useQuery();

  return (
    <div className={isDark ? 'bg-mars-bg pixel-grid-bg' : 'bg-mars-bg-light pixel-grid-bg'}>
      <section className="pt-6 pb-16">
        <div className="pixel-container">
          <div className="text-center max-w-xl mx-auto">
            <Link2 size={40} className="text-mars-accent mx-auto mb-4" />
            <h1 className={`text-3xl md:text-4xl font-bold mb-4 ${isDark ? 'text-white' : 'text-mars-text-light'}`}>生态链接</h1>
            <p className={`text-sm ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>连接云原生、可观测性、AI部署和工程交付生态</p>
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="pixel-container">
          {isLoading ? (
            <div className="text-center py-10">
              <div className="w-8 h-8 border-2 border-mars-accent border-t-transparent animate-spin mx-auto" />
            </div>
          ) : (
            <>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {links?.map((link, i) => (
                  <a key={i} href={link.url} target="_blank" rel="noopener noreferrer" className="pixel-card group cursor-pointer text-center hover:border-mars-accent/50 transition-all">
                    <div className="w-10 h-10 mx-auto mb-3 flex items-center justify-center border-2 border-mars-accent/30 bg-mars-accent-dim text-mars-accent">
                      <Globe size={20} />
                    </div>
                    <h4 className={`text-sm font-bold mb-1 group-hover:text-mars-accent transition-colors ${isDark ? 'text-white' : 'text-mars-text-light'}`}>{link.name}</h4>
                    <p className={`text-xs mb-3 ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>{link.desc}</p>
                    <span className="inline-flex items-center gap-1 text-xs text-mars-accent">
                      访问 <ExternalLink size={10} />
                    </span>
                  </a>
                ))}
              </div>

              <div className="mt-12 pixel-card text-center max-w-lg mx-auto">
                <h3 className={`text-lg font-bold mb-2 ${isDark ? 'text-white' : 'text-mars-text-light'}`}>申请生态链接</h3>
                <p className={`text-xs mb-4 ${isDark ? 'text-mars-text-muted' : 'text-mars-text-muted-light'}`}>如果你的网站也服务部署工程、云原生、AI生产化或技术交付，欢迎申请交换生态链接</p>
                <div className="flex flex-col sm:flex-row gap-3">
                  <input type="text" placeholder="网站名称" className="pixel-input flex-1 text-sm" />
                  <input type="text" placeholder="网站链接" className="pixel-input flex-1 text-sm" />
                </div>
                <button className="pixel-btn mt-4 text-sm py-2 px-6">提交申请</button>
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
