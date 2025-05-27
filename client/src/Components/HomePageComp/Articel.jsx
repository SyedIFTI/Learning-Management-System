import React from 'react'

const Articel = () => {
    const posts = [
        {
          id: 1,
          title: 'Boost your conversion rate',
          href: 'https://imgs.search.brave.com/wxajXT6q0es4-IHH6ExgVZmowfySbaoIX46d9ANB6gE/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9lbGVt/ZW50cy1yZXNpemVk/LmVudmF0b3VzZXJj/b250ZW50LmNvbS9l/bGVtZW50cy12aWRl/by1jb3Zlci1pbWFn/ZXMvZmlsZXMvYTlk/N2VkMjMtODc3ZS00/YzJjLWI1MDItM2M0/ODFhZGM3MmJkL2lu/bGluZV9pbWFnZV9w/cmV2aWV3LmpwZz93/PTUwMCZjZl9maXQ9/Y292ZXImcT04NSZm/b3JtYXQ9YXV0byZz/PWI0MTFlNTYzNTc2/YWI1YjU1ZGQwOTM5/M2NlMjg4MjBlMDhm/MmY1NGVmNWY4OTY2/YzQ0ZWY4MzJhYTRl/NGRlMjE',
          description:
            'Illo sint voluptas. Error voluptates culpa eligendi. Hic vel totam vitae illo...',
          date: 'Mar 16, 2020',
          datetime: '2020-03-16',
          category: { title: 'Marketing', href: '#' },
          author: {
            name: 'Michael Foster',
            role: 'Co-Founder / CTO',
            href: '#',
            imageUrl:
              'https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
          },
        },
        {
          id: 2,
          title: 'Experience the breathtaking views & prespectives',
          href: 'https://imgs.search.brave.com/SEM9RxAmmLVJ6XStNrG2TgDkEidK03QlCTIYJGmZnlA/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMTQx/NzMyMjM3MC9waG90/by9tYW4td2Vhcmlu/Zy12ci10ZWNobm9s/b2d5LWludGVyYWN0/aW5nLXdpdGgtdmly/dHVhbC1lbGVtZW50/cy5qcGc_cz02MTJ4/NjEyJnc9MCZrPTIw/JmM9NmlDOGdISzJQ/a1pvUjZPVEsyU3E2/NFZBWmU4UTRJV0lE/U1FjWF9CN0w0MD0',
          description:
            'Illo sint voluptas. Error voluptates culpa eligendi. Hic vel totam vitae illo...',
          date: 'Mar 16, 2020',
          datetime: '2020-03-16',
          category: { title: 'Marketing', href: '#' },
          author: {
            name: 'Michael Foster',
            role: 'Co-Founder / CTO',
            href: '#',
            imageUrl:
              'https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
          },
        },
        {
          id: 3,
          title: 'Buil up healthy habbits & strong peacfull life',
          href: 'https://imgs.search.brave.com/n2ulGM2mke9hxvqbu5yl1poz67FIaKa6Wb6wslnXoZ8/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvNDk5/NTUwNTA5L3Bob3Rv/L3BvcnRyYWl0LW9m/LXNlbmlvci1tYW4t/c2l0dGluZy1pbi1j/b3R0YWdlLmpwZz9z/PTYxMng2MTImdz0w/Jms9MjAmYz1EdXRE/XzVYLXNnM1ViR1ha/UEQ0dlRUSUx4ZXNn/dTNmOFlSTGw4R0lM/c3pZPQ',
          description:
            'Illo sint voluptas. Error voluptates culpa eligendi. Hic vel totam vitae illo...',
          date: 'Mar 16, 2020',
          datetime: '2020-03-16',
          category: { title: 'Marketing', href: '#' },
          author: {
            name: 'Jamsheed',
            role: 'Co-Founder / CTO',
            href: '#',
            imageUrl:
              'https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?ixlib=rb-1.2.1&ixid=eyJhcHBfaWQiOjEyMDd9&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80',
          },
        },
      
      ]
  return (
    <div className="bg-white py-24 sm:py-32" style={{padding:'0px'}}>
    <div className="mx-auto max-w-7xl px-6 lg:px-8">
      <div className="mx-auto max-w-2xl lg:mx-0">
        <h2 className="text-5xl font-bold tracking-tight  text-gray-900 sm:text-6xl">Latest articles</h2>
      </div>
      <div style={{paddingTop:'0px'}} className="mx-auto  grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16  border-gray-200  sm:mt-16 sm:pt-16 lg:mx-0 lg:max-w-none lg:grid-cols-3">
        {posts.map((post) => (
          <article key={post.id} className="flex w-88  flex-col items-start justify-between rounded-lg overflow-hidden">
            <div className="w-full h-52 rounded-lg overflow-hidden ">
              <img src={post.href} className="w-full h-full" alt="" />
            </div>
            <div className="relative mt-8 flex items-center gap-x-4">
              <img alt="" src={post.author.imageUrl} className="size-10 rounded-full bg-gray-50" />
              <div className="text-sm/6">
                <p className="font-semibold text-gray-900">
                  <a href={post.author.href}>
                    <span className="absolute inset-0" />
                    {post.author.name}
                  </a>
                </p>
                <p className="text-gray-600">{post.author.role}</p>
              </div>
            </div>
            <div className="group relative">
              <h3 className="mt-3 text-lg/6 font-semibold text-gray-900 group-hover:text-gray-600">
                <a href={post.href}>
                  <span className="absolute inset-0" />
                  {post.title}
                </a>
              </h3>
              <p className="mt-2 line-clamp-3 text-sm/6 text-gray-600">{post.description}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  </div>
  )
}

export default Articel