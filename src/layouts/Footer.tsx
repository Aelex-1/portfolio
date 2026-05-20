export const Footer = () => {
    return (
        <footer className='bg-sidebar border-t border-sidebar-border py-6 mt-16'>
            <div className='container max-w-6xl mx-auto px-6 text-center text-sm text-muted-foreground'>
                Developer Portfolio by Aelex. &copy; {new Date().getFullYear()} All rights reserved.
            </div>
        </footer>
    )
}
